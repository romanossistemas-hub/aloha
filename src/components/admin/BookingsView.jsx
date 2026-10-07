'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { BOOKING_SELECT, friendlyError } from '@/lib/admin/data';
import { dayRange } from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import BookingDrawer, { NewBookingDrawer } from './BookingDrawer';
import BookingList from './BookingList';
import { ErrorNote, Loading, PageHeader } from './ui';

const tabs = [
  { id: 'pedidos', label: 'Pedidos', count: 'requested' },
  { id: 'sinal', label: 'Aguardando sinal', count: 'pending_deposit' },
  { id: 'proximos', label: 'Próximos' },
  { id: 'historico', label: 'Histórico' },
  { id: 'todos', label: 'Todos' },
];

function buildQuery(tab, { therapist, date }) {
  const now = new Date().toISOString();
  let query = supabase.from('bookings').select(BOOKING_SELECT).limit(300);

  if (tab === 'pedidos') query = query.eq('status', 'requested').order('created_at', { ascending: false });
  if (tab === 'sinal') query = query.eq('status', 'pending_deposit').order('starts_at', { ascending: true });
  if (tab === 'proximos') query = query.in('status', ['pending_deposit', 'confirmed']).gte('starts_at', now).order('starts_at');
  if (tab === 'historico') query = query.lt('starts_at', now).order('starts_at', { ascending: false });
  if (tab === 'todos') query = query.order('created_at', { ascending: false });

  if (therapist) query = query.eq('therapist_id', therapist);
  if (date) {
    const { from, to } = dayRange(date);
    query = tab === 'pedidos' ? query.eq('requested_date', date) : query.gte('starts_at', from).lte('starts_at', to);
  }
  return query;
}

export default function BookingsView() {
  const { therapists, isAdmin } = useAdmin();
  const [tab, setTab] = useState(null);
  const [filters, setFilters] = useState({ therapist: '', date: '', search: '' });
  const [bookings, setBookings] = useState([]);
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTab(tabs.some((item) => item.id === params.get('aba')) ? params.get('aba') : 'pedidos');
    if (params.get('novo') && isAdmin) setCreating(true);
  }, [isAdmin]);

  const loadCounts = useCallback(async () => {
    const entries = await Promise.all(
      tabs
        .filter((item) => item.count)
        .map(async (item) => {
          const { count } = await supabase.from('bookings').select('id', { count: 'exact', head: true }).eq('status', item.count);
          return [item.id, count];
        })
    );
    setCounts(Object.fromEntries(entries));
  }, []);

  const { therapist, date } = filters;
  const load = useCallback(async () => {
    if (!tab) return;
    setLoading(true);
    const { data, error: loadError } = await buildQuery(tab, { therapist, date });
    setLoading(false);
    setError(friendlyError(loadError));
    setBookings(data || []);
  }, [tab, therapist, date]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    loadCounts();
  }, [loadCounts]);

  const changeTab = (id) => {
    setTab(id);
    window.history.replaceState(null, '', `?aba=${id}`);
  };

  const afterSave = (updated) => {
    setSelected(null);
    setCreating(false);
    if (updated) load();
    loadCounts();
  };

  const term = filters.search.trim().toLowerCase();
  const visible = term
    ? bookings.filter((item) =>
        [item.client?.name, item.client?.phone, item.client?.email].some((value) => value?.toLowerCase().includes(term))
      )
    : bookings;

  return (
    <>
      <PageHeader
        title="Agendamentos"
        description="Pedidos que chegam pelo site, reservas aguardando sinal e a agenda confirmada."
        actions={
          isAdmin && (
            <button type="button" className="adm-btn-primary" onClick={() => setCreating(true)}>
              + Novo agendamento
            </button>
          )
        }
      />

      <div className="mb-4 flex flex-wrap gap-1 border-b border-mata-900/10" role="tablist">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => changeTab(item.id)}
            className={`-mb-px flex items-center gap-2 border-b-2 px-3 py-2 text-sm transition-colors ${
              tab === item.id ? 'border-mata-700 font-medium text-mata-900' : 'border-transparent text-pedra-700 hover:text-mata-900'
            }`}
          >
            {item.label}
            {counts[item.id] > 0 && <span className="rounded-full bg-amber-200 px-1.5 text-xs font-semibold text-amber-950">{counts[item.id]}</span>}
          </button>
        ))}
      </div>

      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          className="adm-input"
          placeholder="Filtrar por cliente, telefone ou e-mail"
          value={filters.search}
          onChange={(event) => setFilters({ ...filters, search: event.target.value })}
        />
        {isAdmin && (
          <select className="adm-input" value={filters.therapist} onChange={(event) => setFilters({ ...filters, therapist: event.target.value })}>
            <option value="">Todos os terapeutas</option>
            {therapists.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        )}
        <input
          type="date"
          className="adm-input"
          aria-label="Filtrar por dia"
          value={filters.date}
          onChange={(event) => setFilters({ ...filters, date: event.target.value })}
        />
      </div>

      <ErrorNote>{error}</ErrorNote>
      {loading ? (
        <Loading />
      ) : (
        <BookingList
          bookings={visible}
          onOpen={setSelected}
          showTherapist={isAdmin}
          empty={tab === 'pedidos' ? 'Nenhum pedido aguardando aprovação.' : 'Nenhum agendamento com esses filtros.'}
        />
      )}

      <BookingDrawer booking={selected} onClose={() => setSelected(null)} onSaved={afterSave} />
      <NewBookingDrawer open={creating} onClose={() => setCreating(false)} onCreated={afterSave} />
    </>
  );
}
