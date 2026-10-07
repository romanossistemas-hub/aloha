'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { BOOKING_SELECT, friendlyError } from '@/lib/admin/data';
import {
  SOURCE,
  addMinutes,
  dateInput,
  formatDateTime,
  formatDay,
  formatMoney,
  formatPlainDate,
  formatTime,
  timeInput,
  toIso,
  whatsappLink,
} from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import { Drawer, ErrorNote, Field, Section, StatusBadge } from './ui';

const needsTime = (status) => !['requested', 'cancelled', 'expired'].includes(status);
const toNumber = (value) => (value === '' || value === null || value === undefined ? null : Number(value));
const durationOf = (booking) =>
  booking.starts_at && booking.ends_at
    ? Math.round((new Date(booking.ends_at) - new Date(booking.starts_at)) / 60000)
    : booking.therapist?.session_minutes || 60;

function whatsappText(booking, therapist, form) {
  const first = booking.client?.name?.split(' ')[0] || '';
  const starts = toIso(form.date, form.time);
  const when = starts ? `${formatDay(starts)}, às ${formatTime(starts)}` : '';
  const who = therapist?.name || '';

  if (form.status === 'pending_deposit') {
    const amount = form.deposit_amount ? ` de ${formatMoney(form.deposit_amount)}` : '';
    const link = therapist?.deposit_url ? `: ${therapist.deposit_url}` : '. Te envio o link em seguida.';
    return `Olá, ${first}! Seu horário com ${who} está reservado para ${when}. Para confirmar, é só pagar o sinal${amount}, que é descontado do valor da sessão${link}`;
  }
  if (form.status === 'confirmed') return `Olá, ${first}! Seu horário com ${who} está confirmado para ${when}. Até lá!`;
  if (form.status === 'requested') return `Olá, ${first}! Recebemos seu pedido de horário com ${who}. Já vamos te responder com as opções.`;
  return `Olá, ${first}!`;
}

export default function BookingDrawer({ booking, onClose, onSaved }) {
  const { therapists, isAdmin } = useAdmin();
  const [form, setForm] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!booking) return;
    setError('');
    setForm({
      therapist_id: booking.therapist_id,
      status: booking.status,
      date: booking.starts_at ? dateInput(booking.starts_at) : booking.requested_date || '',
      time: booking.starts_at ? timeInput(booking.starts_at) : '',
      duration: durationOf(booking),
      deposit_amount: booking.deposit_amount ?? booking.therapist?.deposit_amount ?? '',
      deposit_paid: Boolean(booking.deposit_paid_at),
      price: booking.price ?? '',
      internal_notes: booking.internal_notes || '',
    });
  }, [booking]);

  const therapist = useMemo(
    () => therapists.find((item) => item.id === form?.therapist_id) || booking?.therapist,
    [therapists, form?.therapist_id, booking]
  );

  if (!booking || !form) return null;

  const set = (key) => (event) =>
    setForm((current) => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }));

  const save = async (overrides = {}) => {
    const next = { ...form, ...overrides };
    setError('');
    if (needsTime(next.status) && (!next.date || !next.time)) {
      setError('Defina a data e o horário antes de confirmar.');
      return;
    }

    const startsAt = next.date && next.time ? toIso(next.date, next.time) : null;
    const payload = {
      therapist_id: next.therapist_id,
      status: next.status,
      starts_at: startsAt,
      ends_at: startsAt ? addMinutes(startsAt, Number(next.duration) || 60) : null,
      deposit_amount: toNumber(next.deposit_amount),
      deposit_paid_at: next.deposit_paid ? booking.deposit_paid_at || new Date().toISOString() : null,
      price: toNumber(next.price),
      internal_notes: next.internal_notes.trim() || null,
    };
    // Quem mexe pelo painel assume o prazo: a reserva automatica do site deixa de vencer.
    if (next.status !== booking.status) payload.hold_expires_at = null;

    setSaving(true);
    const { data, error: updateError } = await supabase.from('bookings').update(payload).eq('id', booking.id).select(BOOKING_SELECT).single();
    setSaving(false);
    if (updateError) return setError(friendlyError(updateError));
    onSaved?.(data);
  };

  const actions = {
    requested: [
      { label: 'Aprovar · aguardar sinal', primary: true, run: () => save({ status: 'pending_deposit' }) },
      { label: 'Aprovar já confirmado', run: () => save({ status: 'confirmed' }) },
      { label: 'Recusar', danger: true, run: () => save({ status: 'cancelled' }) },
    ],
    pending_deposit: [
      { label: 'Sinal recebido', primary: true, run: () => save({ status: 'confirmed', deposit_paid: true }) },
      { label: 'Cancelar', danger: true, run: () => save({ status: 'cancelled' }) },
    ],
    confirmed: [
      { label: 'Marcar como realizado', primary: true, run: () => save({ status: 'completed' }) },
      { label: 'Não compareceu', run: () => save({ status: 'no_show' }) },
      { label: 'Cancelar', danger: true, run: () => save({ status: 'cancelled' }) },
    ],
  }[booking.status] || [];

  const whatsapp = whatsappLink(booking.client?.phone, whatsappText(booking, therapist, form));

  return (
    <Drawer
      open
      onClose={onClose}
      title={booking.client?.name || 'Agendamento'}
      subtitle={
        <span className="flex flex-wrap items-center gap-2">
          <StatusBadge status={booking.status} />
          <span>{booking.starts_at ? formatDateTime(booking.starts_at) : 'Sem horário definido'}</span>
        </span>
      }
      footer={
        <>
          {error && <span className="mr-auto text-sm text-rose-800">{error}</span>}
          <button type="button" className="adm-btn-ghost" onClick={onClose}>
            Fechar
          </button>
          <button type="button" className="adm-btn-primary" onClick={() => save()} disabled={saving}>
            {saving ? 'Salvando…' : 'Salvar alterações'}
          </button>
        </>
      }
    >
      <div className="space-y-8">
        {actions.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <button
                key={action.label}
                type="button"
                disabled={saving}
                onClick={action.run}
                className={action.primary ? 'adm-btn-primary' : action.danger ? 'adm-btn-danger' : 'adm-btn-ghost'}
              >
                {action.label}
              </button>
            ))}
          </div>
        )}

        <Section title="Cliente">
          <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-pedra-700">Telefone</dt>
              <dd>{booking.client?.phone || '—'}</dd>
            </div>
            <div>
              <dt className="text-pedra-700">E-mail</dt>
              <dd className="break-all">{booking.client?.email || '—'}</dd>
            </div>
            <div>
              <dt className="text-pedra-700">Plano</dt>
              <dd>{booking.client?.plan === 'mensal' ? 'Mensal' : 'Avulso'}</dd>
            </div>
            <div>
              <dt className="text-pedra-700">Origem</dt>
              <dd>
                {SOURCE[booking.source] || booking.source} · {formatDateTime(booking.created_at)}
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-2">
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="adm-btn-ghost">
                WhatsApp com mensagem pronta
              </a>
            )}
            {booking.client_id && (
              <Link href={`/admin/clientes/?id=${booking.client_id}`} className="adm-btn-ghost">
                Ficha do cliente
              </Link>
            )}
          </div>
          {(booking.requested_date || booking.message) && (
            <div className="rounded-xl bg-areia-100 px-4 py-3 text-sm">
              {booking.requested_date && (
                <p>
                  <span className="text-pedra-700">Pediu: </span>
                  {formatPlainDate(booking.requested_date)}
                  {booking.requested_period ? ` · ${booking.requested_period}` : ''}
                </p>
              )}
              {booking.message && <p className="mt-1 whitespace-pre-line">“{booking.message}”</p>}
            </div>
          )}
          {booking.hold_expires_at && booking.status === 'pending_deposit' && (
            <p className="text-xs text-pedra-700">
              Reserva automática do site: se o sinal não for pago, o horário é liberado em {formatDateTime(booking.hold_expires_at)}.
            </p>
          )}
        </Section>

        <Section title="Horário">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Terapeuta" className="sm:col-span-2">
              <select className="adm-input" value={form.therapist_id} onChange={set('therapist_id')} disabled={!isAdmin}>
                {therapists.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                    {item.active ? '' : ' (inativo)'}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Data">
              <input type="date" className="adm-input" value={form.date} onChange={set('date')} />
            </Field>
            <Field label="Início">
              <input type="time" step="900" className="adm-input" value={form.time} onChange={set('time')} />
            </Field>
            <Field label="Duração (min)">
              <input type="number" min="15" step="15" className="adm-input" value={form.duration} onChange={set('duration')} />
            </Field>
            <Field label="Status">
              <select className="adm-input" value={form.status} onChange={set('status')}>
                <option value="requested">Aguardando aprovação</option>
                <option value="pending_deposit">Aguardando sinal</option>
                <option value="confirmed">Confirmado</option>
                <option value="completed">Realizado</option>
                <option value="no_show">Não compareceu</option>
                <option value="cancelled">Cancelado</option>
                <option value="expired">Expirado</option>
              </select>
            </Field>
          </div>
        </Section>

        <Section title="Valores">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Sinal (R$)">
              <input type="number" min="0" step="0.01" className="adm-input" value={form.deposit_amount} onChange={set('deposit_amount')} />
            </Field>
            <Field label="Valor da sessão (R$)" hint="Preenchido no fim; o sinal é descontado.">
              <input type="number" min="0" step="0.01" className="adm-input" value={form.price} onChange={set('price')} />
            </Field>
            <label className="flex items-center gap-2 self-center pt-4 text-sm">
              <input type="checkbox" checked={form.deposit_paid} onChange={set('deposit_paid')} className="h-4 w-4 accent-mata-700" />
              Sinal pago
            </label>
          </div>
          {form.price !== '' && form.deposit_paid && form.deposit_amount !== '' && (
            <p className="text-sm text-pedra-700">
              A receber no fim: <strong className="text-mata-900">{formatMoney(Math.max(0, Number(form.price) - Number(form.deposit_amount)))}</strong>
            </p>
          )}
        </Section>

        <Section title="Observações internas">
          <textarea
            rows={3}
            className="adm-input"
            value={form.internal_notes}
            onChange={set('internal_notes')}
            placeholder="Visível só para a equipe. Não registre informações de saúde."
          />
        </Section>
        <ErrorNote>{error}</ErrorNote>
      </div>
    </Drawer>
  );
}

function ClientPicker({ value, onChange }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  useEffect(() => {
    const term = query.trim();
    if (term.length < 2) {
      setResults([]);
      return undefined;
    }
    const timer = setTimeout(async () => {
      const like = `%${term.replace(/[%,()]/g, ' ')}%`;
      const { data } = await supabase
        .from('clients')
        .select('id, name, email, phone, plan')
        .or(`name.ilike.${like},email.ilike.${like},phone.ilike.${like}`)
        .order('name')
        .limit(8);
      setResults(data || []);
    }, 250);
    return () => clearTimeout(timer);
  }, [query]);

  if (value?.id) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-mata-900/15 bg-white px-3 py-2 text-sm">
        <span>
          <strong className="font-medium">{value.name}</strong>
          <span className="text-pedra-700"> · {value.phone || value.email || 'sem contato'}</span>
        </span>
        <button type="button" className="text-xs text-pedra-700 underline" onClick={() => onChange(null)}>
          Trocar
        </button>
      </div>
    );
  }

  if (value?.isNew) {
    const set = (key) => (event) => onChange({ ...value, [key]: event.target.value });
    return (
      <div className="grid gap-3 rounded-xl border border-mata-900/10 bg-white p-4 sm:grid-cols-2">
        <Field label="Nome *" className="sm:col-span-2">
          <input className="adm-input" value={value.name} onChange={set('name')} required />
        </Field>
        <Field label="Telefone / WhatsApp">
          <input className="adm-input" value={value.phone} onChange={set('phone')} />
        </Field>
        <Field label="E-mail">
          <input type="email" className="adm-input" value={value.email} onChange={set('email')} />
        </Field>
        <button type="button" className="justify-self-start text-xs text-pedra-700 underline" onClick={() => onChange(null)}>
          Buscar cliente existente
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <input
        className="adm-input"
        placeholder="Buscar por nome, e-mail ou telefone"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        autoFocus
      />
      {results.length > 0 && (
        <ul className="divide-y divide-mata-900/5 overflow-hidden rounded-lg border border-mata-900/10 bg-white">
          {results.map((client) => (
            <li key={client.id}>
              <button type="button" className="w-full px-3 py-2 text-left text-sm hover:bg-areia-100" onClick={() => onChange(client)}>
                <strong className="font-medium">{client.name}</strong>
                <span className="text-pedra-700"> · {client.phone || client.email || 'sem contato'}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="text-sm text-mata-700 underline-offset-4 hover:underline"
        onClick={() => onChange({ isNew: true, name: query.trim(), phone: '', email: '' })}
      >
        + Cadastrar novo cliente
      </button>
    </div>
  );
}

export function NewBookingDrawer({ open, initialClient, onClose, onCreated }) {
  const { therapists } = useAdmin();
  const active = therapists.filter((item) => item.active);
  const [client, setClient] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!open) return;
    const first = active[0];
    setClient(initialClient || null);
    setError('');
    setForm({
      therapist_id: first?.id || '',
      date: '',
      time: '',
      duration: first?.session_minutes || 60,
      status: 'confirmed',
      deposit_amount: first?.deposit_amount ?? '',
      deposit_paid: false,
      price: '',
      message: '',
      internal_notes: '',
    });
  }, [open]); // só ao abrir: não reiniciar o formulário quando a lista de terapeutas recarrega

  if (!open) return null;

  const set = (key) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setForm((current) => {
      const next = { ...current, [key]: value };
      if (key === 'therapist_id') {
        const chosen = therapists.find((item) => item.id === value);
        next.duration = chosen?.session_minutes || current.duration;
        next.deposit_amount = chosen?.deposit_amount ?? current.deposit_amount;
      }
      return next;
    });
  };

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!client || (client.isNew && !client.name.trim())) return setError('Escolha ou cadastre o cliente.');
    if (!form.therapist_id) return setError('Escolha o terapeuta.');
    if (needsTime(form.status) && (!form.date || !form.time)) return setError('Defina a data e o horário.');

    setSaving(true);
    let clientId = client.id;
    if (client.isNew) {
      const { data, error: clientError } = await supabase
        .from('clients')
        .insert({
          name: client.name.trim(),
          phone: client.phone.trim() || null,
          email: client.email.trim().toLowerCase() || null,
          source: 'painel',
        })
        .select('id')
        .single();
      if (clientError) {
        setSaving(false);
        return setError(
          clientError.code === '23505' ? 'Já existe um cliente com esse e-mail. Use a busca para selecioná-lo.' : friendlyError(clientError)
        );
      }
      clientId = data.id;
      setClient({ ...client, id: clientId, isNew: false });
    }

    const startsAt = form.date && form.time ? toIso(form.date, form.time) : null;
    const { data, error: bookingError } = await supabase
      .from('bookings')
      .insert({
        client_id: clientId,
        therapist_id: form.therapist_id,
        status: form.status,
        source: 'admin',
        starts_at: startsAt,
        ends_at: startsAt ? addMinutes(startsAt, Number(form.duration) || 60) : null,
        requested_date: !startsAt && form.date ? form.date : null,
        deposit_amount: toNumber(form.deposit_amount),
        deposit_paid_at: form.deposit_paid ? new Date().toISOString() : null,
        price: toNumber(form.price),
        message: form.message.trim() || null,
        internal_notes: form.internal_notes.trim() || null,
      })
      .select(BOOKING_SELECT)
      .single();
    setSaving(false);
    if (bookingError) return setError(friendlyError(bookingError));
    onCreated?.(data);
  };

  return (
    <Drawer
      open
      onClose={onClose}
      title="Novo agendamento"
      footer={
        <>
          <button type="button" className="adm-btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" form="novo-agendamento" className="adm-btn-primary" disabled={saving}>
            {saving ? 'Salvando…' : 'Criar agendamento'}
          </button>
        </>
      }
    >
      <form id="novo-agendamento" onSubmit={submit} className="space-y-8">
        <Section title="Cliente">
          <ClientPicker value={client} onChange={setClient} />
        </Section>

        <Section title="Horário">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Terapeuta" className="sm:col-span-2">
              <select className="adm-input" value={form.therapist_id} onChange={set('therapist_id')}>
                {active.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Data">
              <input type="date" className="adm-input" value={form.date} onChange={set('date')} />
            </Field>
            <Field label="Início">
              <input type="time" step="900" className="adm-input" value={form.time} onChange={set('time')} />
            </Field>
            <Field label="Duração (min)">
              <input type="number" min="15" step="15" className="adm-input" value={form.duration} onChange={set('duration')} />
            </Field>
            <Field label="Status">
              <select className="adm-input" value={form.status} onChange={set('status')}>
                <option value="confirmed">Confirmado</option>
                <option value="pending_deposit">Aguardando sinal</option>
                <option value="requested">Aguardando aprovação (sem horário)</option>
              </select>
            </Field>
          </div>
        </Section>

        <Section title="Valores">
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Sinal (R$)">
              <input type="number" min="0" step="0.01" className="adm-input" value={form.deposit_amount} onChange={set('deposit_amount')} />
            </Field>
            <Field label="Valor da sessão (R$)">
              <input type="number" min="0" step="0.01" className="adm-input" value={form.price} onChange={set('price')} />
            </Field>
            <label className="flex items-center gap-2 self-center pt-4 text-sm">
              <input type="checkbox" checked={form.deposit_paid} onChange={set('deposit_paid')} className="h-4 w-4 accent-mata-700" />
              Sinal pago
            </label>
          </div>
        </Section>

        <Section title="Observações">
          <Field label="Pedido do cliente">
            <textarea rows={2} className="adm-input" value={form.message} onChange={set('message')} />
          </Field>
          <Field label="Observações internas" hint="Visível só para a equipe. Não registre informações de saúde.">
            <textarea rows={2} className="adm-input" value={form.internal_notes} onChange={set('internal_notes')} />
          </Field>
        </Section>
        <ErrorNote>{error}</ErrorNote>
      </form>
    </Drawer>
  );
}
