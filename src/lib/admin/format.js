export const TIME_ZONE = 'America/Sao_Paulo';
// Sem horario de verao no Brasil desde 2019.
const OFFSET = '-03:00';

export const STATUS = {
  requested: { label: 'Aguardando aprovação', className: 'bg-amber-100 text-amber-900 ring-amber-300' },
  pending_deposit: { label: 'Aguardando sinal', className: 'bg-sky-100 text-sky-900 ring-sky-300' },
  confirmed: { label: 'Confirmado', className: 'bg-emerald-100 text-emerald-900 ring-emerald-300' },
  completed: { label: 'Realizado', className: 'bg-stone-200 text-stone-800 ring-stone-300' },
  cancelled: { label: 'Cancelado', className: 'bg-rose-100 text-rose-900 ring-rose-300' },
  no_show: { label: 'Não compareceu', className: 'bg-rose-100 text-rose-900 ring-rose-300' },
  expired: { label: 'Expirado', className: 'bg-stone-100 text-stone-600 ring-stone-300' },
};

export const SOURCE = {
  site_slot: 'Site · horário da agenda',
  site_request: 'Site · pedido de horário',
  admin: 'Painel',
};

export const ACTIVE_STATUSES = ['pending_deposit', 'confirmed'];

const fmt = (options) => new Intl.DateTimeFormat('pt-BR', { timeZone: TIME_ZONE, ...options });

export const formatDateTime = (iso) =>
  iso ? fmt({ weekday: 'short', day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso)) : '—';

export const formatDate = (iso) => (iso ? fmt({ day: '2-digit', month: '2-digit', year: 'numeric' }).format(new Date(iso)) : '—');

export const formatTime = (iso) => (iso ? fmt({ hour: '2-digit', minute: '2-digit' }).format(new Date(iso)) : '');

export const formatDay = (iso) => (iso ? fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(iso)) : '');

/** Data YYYY-MM-DD (sem hora) exibida como dd/mm/aaaa, sem cair no dia anterior por fuso. */
export const formatPlainDate = (value) => (value ? value.split('-').reverse().join('/') : '—');

export const formatMoney = (value) =>
  value === null || value === undefined || value === ''
    ? '—'
    : Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

/** Valores para <input type="date"> e <input type="time"> no fuso do Rio. */
export const dateInput = (iso) => (iso ? new Date(iso).toLocaleDateString('en-CA', { timeZone: TIME_ZONE }) : '');
export const timeInput = (iso) =>
  iso ? new Date(iso).toLocaleTimeString('en-GB', { timeZone: TIME_ZONE, hour: '2-digit', minute: '2-digit' }) : '';

export const toIso = (date, time) => (date && time ? new Date(`${date}T${time}:00${OFFSET}`).toISOString() : null);

export const addMinutes = (iso, minutes) => new Date(new Date(iso).getTime() + minutes * 60000).toISOString();

export const todayInput = () => dateInput(new Date().toISOString());

export const dayRange = (date) => ({
  from: new Date(`${date}T00:00:00${OFFSET}`).toISOString(),
  to: new Date(`${date}T23:59:59${OFFSET}`).toISOString(),
});

export function whatsappLink(phone, text = '') {
  let digits = (phone || '').replace(/\D/g, '');
  if (!digits) return null;
  const international = phone.trim().startsWith('+');
  if (!international && digits.length <= 11) digits = `55${digits}`;
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}

export const splitList = (value) =>
  (value || '')
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);

export const splitParagraphs = (value) =>
  (value || '')
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean);

export const WEEKDAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
