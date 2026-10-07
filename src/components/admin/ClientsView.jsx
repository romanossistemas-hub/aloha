'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { BOOKING_SELECT, friendlyError } from '@/lib/admin/data';
import { formatDate, whatsappLink } from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import BookingDrawer, { NewBookingDrawer } from './BookingDrawer';
import BookingList from './BookingList';
import { Drawer, Empty, ErrorNote, Field, Loading, PageHeader, Section } from './ui';

const blank = { name: '', email: '', phone: '', plan: 'avulso', source: '', locale: 'pt', notes: '' };

function ClientDrawer({ client, onClose, onSaved, onDeleted }) {
  const { isAdmin } = useAdmin();
  const isNew = !client.id;
  const [form, setForm] = useState({ ...blank, ...client });
  const [history, setHistory] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [selected, setSelected] = useState(null);
  const [booking, setBooking] = useState(false);

  const loadHistory = useCallback(async () => {
    if (isNew) return;
    const { data } = await supabase.from('bookings').select(BOOKING_SELECT).eq('client_id', client.id).order('created_at', { ascending: false });
    setHistory(data || []);
  }, [client.id, isNew]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const save = async (event) => {
    event.preventDefault();
    setError('');
    if (!form.name.trim()) return setError('Informe o nome.');
    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase() || null,
      phone: form.phone.trim() || null,
      plan: form.plan,
      source: form.source.trim() || (isNew ? 'painel' : null),
      locale: form.locale,
      notes: form.notes.trim() || null,
    };
    setSaving(true);
    const query = isNew ? supabase.from('clients').insert(payload) : supabase.from('clients').update(payload).eq('id', client.id);
    const { data, error: saveError } = await query.select('*').single();
    setSaving(false);
    if (saveError) return setError(friendlyError(saveError));
    onSaved(data);
  };

  const remove = async () => {
    if (!window.confirm(`Excluir o cadastro de ${client.name}? Isso não pode ser desfeito.`)) return;
    const { error: deleteError } = await supabase.from('clients').delete().eq('id', client.id);
    if (deleteError) return setError(friendlyError(deleteError));
    onDeleted();
  };

  const whatsapp = whatsappLink(form.phone);

  return (
    <>
      <Drawer
        open
        onClose={onClose}
        title={isNew ? 'Novo cliente' : client.name}
        subtitle={!isNew && `Cliente desde ${formatDate(client.created_at)}`}
        footer={
          <>
            {isAdmin && !isNew && (
              <button type="button" className="adm-btn-danger mr-auto" onClick={remove}>
                Excluir
              </button>
            )}
            <button type="button" className="adm-btn-ghost" onClick={onClose}>
              Fechar
            </button>
            {isAdmin && (
              <button type="submit" form="cliente" className="adm-btn-primary" disabled={saving}>
                {saving ? 'Salvando…' : isNew ? 'Cadastrar' : 'Salvar'}
              </button>
            )}
          </>
        }
      >
        <div className="space-y-8">
          <form id="cliente" onSubmit={save}>
            <fieldset disabled={!isAdmin} className="grid gap-4 sm:grid-cols-2">
              <Field label="Nome *" className="sm:col-span-2">
                <input className="adm-input" value={form.name} onChange={set('name')} required />
              </Field>
              <Field label="Telefone / WhatsApp">
                <input className="adm-input" value={form.phone || ''} onChange={set('phone')} />
              </Field>
              <Field label="E-mail">
                <input type="email" className="adm-input" value={form.email || ''} onChange={set('email')} />
              </Field>
              <Field label="Plano">
                <select className="adm-input" value={form.plan} onChange={set('plan')}>
                  <option value="avulso">Avulso</option>
                  <option value="mensal">Mensal</option>
                </select>
              </Field>
              <Field label="Idioma">
                <select className="adm-input" value={form.locale} onChange={set('locale')}>
                  <option value="pt">Português</option>
                  <option value="en">Inglês</option>
                </select>
              </Field>
              <Field label="Como conheceu" className="sm:col-span-2">
                <input className="adm-input" value={form.source || ''} onChange={set('source')} placeholder="Site, indicação, Instagram…" />
              </Field>
              <Field label="Observações" hint="Preferências e combinados. Não registre informações de saúde." className="sm:col-span-2">
                <textarea rows={3} className="adm-input" value={form.notes || ''} onChange={set('notes')} />
              </Field>
            </fieldset>
          </form>

          {!isNew && (
            <div className="flex flex-wrap gap-2">
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="adm-btn-ghost">
                  WhatsApp
                </a>
              )}
              {isAdmin && (
                <button type="button" className="adm-btn-ghost" onClick={() => setBooking(true)}>
                  + Agendar para este cliente
                </button>
              )}
            </div>
          )}

          <ErrorNote>{error}</ErrorNote>

          {!isNew && (
            <Section title="Atendimentos">
              {history ? <BookingList bookings={history} onOpen={setSelected} compact empty="Nenhum agendamento ainda." /> : <Loading />}
            </Section>
          )}
        </div>
      </Drawer>

      <BookingDrawer
        booking={selected}
        onClose={() => setSelected(null)}
        onSaved={() => {
          setSelected(null);
          loadHistory();
        }}
      />
      <NewBookingDrawer
        open={booking}
        initialClient={client}
        onClose={() => setBooking(false)}
        onCreated={() => {
          setBooking(false);
          loadHistory();
        }}
      />
    </>
  );
}

export default function ClientsView() {
  const { isAdmin } = useAdmin();
  const [search, setSearch] = useState('');
  const [plan, setPlan] = useState('');
  const [clients, setClients] = useState(null);
  const [error, setError] = useState('');
  const [open, setOpen] = useState(null);

  const load = useCallback(async () => {
    let query = supabase.from('clients').select('*').order('name').limit(300);
    const term = search.trim().replace(/[%,()]/g, ' ');
    if (term) query = query.or(`name.ilike.%${term}%,email.ilike.%${term}%,phone.ilike.%${term}%`);
    if (plan) query = query.eq('plan', plan);
    const { data, error: loadError } = await query;
    setError(friendlyError(loadError));
    setClients(data || []);
  }, [search, plan]);

  useEffect(() => {
    const timer = setTimeout(load, 250);
    return () => clearTimeout(timer);
  }, [load]);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('id');
    if (!id) return;
    supabase
      .from('clients')
      .select('*')
      .eq('id', id)
      .maybeSingle()
      .then(({ data }) => data && setOpen(data));
  }, []);

  const close = () => {
    setOpen(null);
    if (window.location.search) window.history.replaceState(null, '', window.location.pathname);
  };

  return (
    <>
      <PageHeader
        title="Clientes"
        description={isAdmin ? 'Quem já agendou pelo site ou foi cadastrado pela equipe.' : 'Clientes que já agendaram com você.'}
        actions={
          isAdmin && (
            <button type="button" className="adm-btn-primary" onClick={() => setOpen({})}>
              + Novo cliente
            </button>
          )
        }
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <input className="adm-input" placeholder="Buscar por nome, e-mail ou telefone" value={search} onChange={(event) => setSearch(event.target.value)} />
        <select className="adm-input" value={plan} onChange={(event) => setPlan(event.target.value)}>
          <option value="">Todos os planos</option>
          <option value="avulso">Avulso</option>
          <option value="mensal">Mensal</option>
        </select>
      </div>

      <ErrorNote>{error}</ErrorNote>
      {!clients ? (
        <Loading />
      ) : !clients.length ? (
        <Empty>{search || plan ? 'Nenhum cliente encontrado.' : 'Nenhum cliente cadastrado ainda.'}</Empty>
      ) : (
        <ul className="adm-card divide-y divide-mata-900/5 overflow-hidden">
          {clients.map((client) => (
            <li key={client.id}>
              <button
                type="button"
                onClick={() => setOpen(client)}
                className="grid w-full gap-x-4 gap-y-0.5 px-4 py-3 text-left text-sm hover:bg-areia-50 sm:grid-cols-[1fr_12rem_auto] sm:items-center"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium">{client.name}</span>
                  <span className="block truncate text-xs text-pedra-700">{client.email || 'sem e-mail'}</span>
                </span>
                <span className="text-pedra-700">{client.phone || '—'}</span>
                <span
                  className={`justify-self-start rounded-full px-2.5 py-0.5 text-xs font-medium sm:justify-self-end ${
                    client.plan === 'mensal' ? 'bg-mata-800 text-areia-100' : 'bg-areia-200 text-mata-900'
                  }`}
                >
                  {client.plan === 'mensal' ? 'Mensal' : 'Avulso'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {open && (
        <ClientDrawer
          key={open.id || 'novo'}
          client={open}
          onClose={close}
          onSaved={(saved) => {
            setOpen(saved);
            load();
          }}
          onDeleted={() => {
            close();
            load();
          }}
        />
      )}
    </>
  );
}
