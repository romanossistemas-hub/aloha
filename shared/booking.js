/**
 * Agendamento online, usado pelo Worker (worker.js) e pela tela de agendamento.
 *
 * Os horarios livres saem de duas fontes, somadas:
 * - o banco (Supabase): agendamentos ativos e o horario de atendimento de
 *   cada terapeuta, cadastrados no painel;
 * - a agenda do Google (opcional): compromissos pessoais do terapeuta, lidos
 *   como livre/ocupado. O ID da agenda fica no cadastro do terapeuta ou em
 *   CALENDAR_ID_<ID>, e a chave em GOOGLE_CALENDAR_API_KEY.
 */

import { clean, deliverLead, isValidEmail, json, looksLikeBot } from './leads.js';
import {
  activeBookings,
  expireHolds,
  findTherapist,
  hasSupabase,
  insertBooking,
  SupabaseError,
  upsertClient,
} from './supabase.js';

// O Brasil nao tem horario de verao desde 2019, entao o offset e fixo.
const OFFSET = '-03:00';
const OFFSET_MS = -3 * 60 * 60 * 1000;

export const bookingRules = {
  sessionMinutes: 60,
  // Intervalo livre exigido antes e depois de cada compromisso.
  bufferMinutes: 30,
  stepMinutes: 60,
  minNoticeHours: 12,
  daysAhead: 21,
  slotsToShow: 3,
  // Um horario por dia espalha as opcoes pela semana.
  maxPerDay: 1,
  // Horas que uma reserva do site fica segura esperando o sinal.
  holdHours: 12,
  // 0 = domingo. null = sem atendimento.
  hours: {
    0: null,
    1: ['09:00', '19:00'],
    2: ['09:00', '19:00'],
    3: ['09:00', '19:00'],
    4: ['09:00', '19:00'],
    5: ['09:00', '19:00'],
    6: ['09:00', '14:00'],
  },
};

const MINUTE = 60 * 1000;

const pad = (value) => String(value).padStart(2, '0');

/** Data local (Rio) no formato YYYY-MM-DD e dia da semana. */
const localDay = (date) => {
  const shifted = new Date(date.getTime() + OFFSET_MS);
  return {
    iso: `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}`,
    weekday: shifted.getUTCDay(),
  };
};

const at = (dayIso, time) => new Date(`${dayIso}T${time}:00${OFFSET}`);

const overlaps = (start, end, busy) =>
  busy.some((interval) => start < interval.end && end > interval.start);

export function computeSlots({ busy = [], now = new Date(), rules = bookingRules }) {
  const buffer = rules.bufferMinutes * MINUTE;
  const blocked = busy.map((interval) => ({
    start: new Date(new Date(interval.start).getTime() - buffer),
    end: new Date(new Date(interval.end).getTime() + buffer),
  }));

  const earliest = new Date(now.getTime() + rules.minNoticeHours * 60 * MINUTE);
  const slots = [];

  for (let offset = 0; offset <= rules.daysAhead && slots.length < rules.slotsToShow; offset += 1) {
    const day = localDay(new Date(now.getTime() + offset * 24 * 60 * MINUTE));
    const window = rules.hours[day.weekday];
    if (!window) continue;

    const open = at(day.iso, window[0]);
    const close = at(day.iso, window[1]);
    let perDay = 0;

    for (
      let start = open;
      start.getTime() + rules.sessionMinutes * MINUTE <= close.getTime();
      start = new Date(start.getTime() + rules.stepMinutes * MINUTE)
    ) {
      const end = new Date(start.getTime() + rules.sessionMinutes * MINUTE);
      if (start < earliest || overlaps(start, end, blocked)) continue;

      slots.push({ start: start.toISOString(), end: end.toISOString() });
      perDay += 1;
      if (perDay >= rules.maxPerDay || slots.length >= rules.slotsToShow) break;
    }
  }

  return slots;
}

async function fetchGoogleBusy({ calendarId, apiKey, timeMin, timeMax }) {
  const response = await fetch(
    `https://www.googleapis.com/calendar/v3/freeBusy?key=${encodeURIComponent(apiKey)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timeMin: timeMin.toISOString(),
        timeMax: timeMax.toISOString(),
        items: [{ id: calendarId }],
      }),
    }
  );

  if (!response.ok) throw new Error(`calendar responded ${response.status}`);

  const data = await response.json();
  const calendar = data.calendars?.[calendarId];
  if (!calendar || calendar.errors?.length) {
    throw new Error(`calendar unavailable: ${JSON.stringify(calendar?.errors || 'missing')}`);
  }

  return calendar.busy || [];
}

/**
 * Junta o que se sabe do terapeuta: cadastro no banco (se houver), agenda
 * do Google e regras de horario. `configured` = existe alguma fonte de agenda.
 */
async function loadContext(slug, env) {
  if (!/^[a-z0-9-]+$/.test(slug || '')) return { configured: false };

  const db = hasSupabase(env);
  const therapist = db ? await findTherapist(env, slug) : null;
  if (db && (!therapist || !therapist.active)) return { configured: false };

  const calendarId = therapist?.calendar_id || env?.[`CALENDAR_ID_${slug.toUpperCase().replace(/-/g, '_')}`];
  const apiKey = env?.GOOGLE_CALENDAR_API_KEY;
  const google = Boolean(calendarId && apiKey);

  const rules = {
    ...bookingRules,
    sessionMinutes: therapist?.session_minutes || bookingRules.sessionMinutes,
    hours: therapist?.working_hours || bookingRules.hours,
  };

  const busyBetween = async (timeMin, timeMax) => {
    const [fromGoogle, fromDb] = await Promise.all([
      google ? fetchGoogleBusy({ calendarId, apiKey, timeMin, timeMax }) : [],
      therapist ? activeBookings(env, therapist.id, timeMin, timeMax) : [],
    ]);
    return [...fromGoogle, ...fromDb];
  };

  return { configured: db || google, therapist, rules, busyBetween };
}

export async function handleSlots(request, env) {
  const slug = new URL(request.url).searchParams.get('terapeuta');

  try {
    if (hasSupabase(env)) await expireHolds(env);
    const context = await loadContext(slug, env);

    // Sem agenda conectada a tela cai direto no pedido de horario.
    if (!context.configured) return json({ configured: false, slots: [] });

    const now = new Date();
    const busy = await context.busyBetween(
      now,
      new Date(now.getTime() + (context.rules.daysAhead + 1) * 24 * 60 * MINUTE)
    );
    return json({ configured: true, slots: computeSlots({ busy, now, rules: context.rules }) });
  } catch (error) {
    console.error('[horarios] falha ao ler agenda', error);
    return json({ configured: false, slots: [], error: 'calendar-failed' });
  }
}

const formatWhen = (iso) =>
  new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(iso));

export async function handleBooking(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return json({ error: 'invalid-json' }, 400);
  }

  if (looksLikeBot(payload)) return json({ ok: true });

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 160).toLowerCase();
  const phone = clean(payload.phone, 40);
  const slug = clean(payload.therapist, 40);
  const therapistName = clean(payload.therapistName, 80);
  const message = clean(payload.message, 2000);
  const locale = clean(payload.locale, 5) || 'pt';
  const isRequest = payload.type === 'request';

  if (!name || !isValidEmail(email) || !phone || !slug) {
    return json({ error: 'missing-fields' }, 422);
  }

  let context;
  try {
    if (hasSupabase(env)) await expireHolds(env);
    context = await loadContext(slug, env);
  } catch (error) {
    console.error('[agendamento] falha ao carregar terapeuta', error);
    context = { configured: false };
  }

  const booking = {
    therapist_id: context.therapist?.id,
    locale,
    message: message || null,
    deposit_amount: context.therapist?.deposit_amount ?? null,
  };
  let when = '';

  if (isRequest) {
    const date = clean(payload.date, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return json({ error: 'missing-fields' }, 422);
    const period = clean(payload.period, 60);
    when = `${date} — ${period || 'horário a combinar'}`;
    Object.assign(booking, {
      status: 'requested',
      source: 'site_request',
      requested_date: date,
      requested_period: period || null,
    });
  } else {
    const start = new Date(clean(payload.start, 40));
    if (Number.isNaN(start.getTime()) || start < new Date()) {
      return json({ error: 'invalid-slot' }, 422);
    }
    const sessionMinutes = context.rules?.sessionMinutes || bookingRules.sessionMinutes;
    const end = new Date(start.getTime() + sessionMinutes * MINUTE);

    // Confere de novo: alguem pode ter ocupado o horario desde que a tela abriu.
    if (context.configured) {
      try {
        const buffer = bookingRules.bufferMinutes * MINUTE;
        const busy = await context.busyBetween(
          new Date(start.getTime() - buffer),
          new Date(end.getTime() + buffer)
        );
        if (busy.length) return json({ error: 'slot-taken' }, 409);
      } catch (error) {
        console.error('[agendamento] falha ao reconferir agenda', error);
      }
    }

    when = formatWhen(start.toISOString());
    Object.assign(booking, {
      status: 'pending_deposit',
      source: 'site_slot',
      starts_at: start.toISOString(),
      ends_at: end.toISOString(),
      hold_expires_at: new Date(Date.now() + bookingRules.holdHours * 60 * MINUTE).toISOString(),
    });
  }

  if (context.therapist) {
    try {
      const client = await upsertClient(env, { name, email, phone, locale });
      await insertBooking(env, { ...booking, client_id: client.id });
    } catch (error) {
      // 409 = a regra do banco barrou dois agendamentos no mesmo horario.
      if (error instanceof SupabaseError && error.status === 409) {
        return json({ error: 'slot-taken' }, 409);
      }
      console.error('[agendamento] falha ao gravar no banco', error);
      return json({ error: 'delivery-failed' }, 502);
    }
  }

  try {
    await deliverLead({
      env,
      subject: isRequest
        ? `Pedido de horário — ${therapistName || slug} — aguarda aprovação`
        : `Pré-reserva — ${therapistName || slug} — ${when} — aguardando sinal`,
      fields: {
        Tipo: isRequest ? 'Pedido de horário fora da agenda (aprovar)' : 'Pré-reserva de horário da agenda',
        Terapeuta: therapistName || slug,
        Horário: when,
        Nome: name,
        'E-mail': email,
        Telefone: phone,
        Mensagem: message,
        Idioma: locale,
      },
    });
  } catch (error) {
    // Com o banco, o agendamento ja esta salvo e aparece no painel.
    console.error('[agendamento] falha ao enviar e-mail', error);
    if (!context.therapist) return json({ error: 'delivery-failed' }, 502);
  }

  return json({ ok: true });
}
