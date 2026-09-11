/**
 * Entrega dos formularios, usada pelo Worker em worker.js.
 *
 * Sem provedor configurado, a mensagem apenas fica no log do Worker e o
 * visitante recebe confirmacao. Definindo RESEND_API_KEY, LEADS_TO_EMAIL e
 * LEADS_FROM_EMAIL nas variaveis do projeto no Cloudflare, a mesma funcao
 * passa a enviar e-mail de verdade, sem alterar componentes nem rotas.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isValidEmail = (value) => typeof value === 'string' && EMAIL_RE.test(value.trim());

export const clean = (value, maxLength = 2000) =>
  typeof value === 'string' ? value.trim().slice(0, maxLength) : '';

/** O campo isca `company` so e preenchido por robo. */
export const looksLikeBot = (payload) => Boolean(clean(payload?.company, 80));

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

export async function deliverLead({ subject, fields, env }) {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');

  const apiKey = env?.RESEND_API_KEY;
  const to = env?.LEADS_TO_EMAIL;
  const from = env?.LEADS_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    console.info(`[lead] ${subject}\n${body}`);
    return { delivered: false, reason: 'provider-not-configured' };
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: to.split(',').map((address) => address.trim()),
      subject,
      text: body,
      reply_to: fields['E-mail'] || undefined,
    }),
  });

  if (!response.ok) {
    throw new Error(`email provider responded ${response.status}`);
  }

  return { delivered: true };
}

const parsePayload = async (request) => {
  try {
    return { payload: await request.json() };
  } catch {
    return { error: json({ error: 'invalid-json' }, 400) };
  }
};

export async function handleContact(request, env) {
  const parsed = await parsePayload(request);
  if (parsed.error) return parsed.error;

  const payload = parsed.payload;

  if (looksLikeBot(payload)) {
    return json({ ok: true });
  }

  const name = clean(payload.name, 120);
  const email = clean(payload.email, 160);

  if (!name || !isValidEmail(email)) {
    return json({ error: 'missing-fields' }, 422);
  }

  try {
    await deliverLead({
      env,
      subject: `Contato pelo site — ${clean(payload.interest, 80) || 'assunto não informado'}`,
      fields: {
        Nome: name,
        'E-mail': email,
        Telefone: clean(payload.phone, 40),
        Interesse: clean(payload.interest, 80),
        Pessoas: clean(payload.people, 10),
        Datas: clean(payload.dates, 120),
        'Como conheceu': clean(payload.source, 120),
        Mensagem: clean(payload.message, 4000),
        Idioma: clean(payload.locale, 5),
      },
    });

    return json({ ok: true });
  } catch (error) {
    console.error('[contato] falha ao entregar mensagem', error);
    return json({ error: 'delivery-failed' }, 502);
  }
}

export async function handleNewsletter(request, env) {
  const parsed = await parsePayload(request);
  if (parsed.error) return parsed.error;

  const payload = parsed.payload;

  if (looksLikeBot(payload)) {
    return json({ ok: true });
  }

  const email = clean(payload.email, 160);

  if (!isValidEmail(email)) {
    return json({ error: 'invalid-email' }, 422);
  }

  try {
    await deliverLead({
      env,
      subject: 'Nova inscrição na lista de avisos',
      fields: {
        Nome: clean(payload.name, 120),
        'E-mail': email,
        Idioma: clean(payload.locale, 5),
      },
    });

    return json({ ok: true });
  } catch (error) {
    console.error('[newsletter] falha ao registrar inscrição', error);
    return json({ error: 'delivery-failed' }, 502);
  }
}
