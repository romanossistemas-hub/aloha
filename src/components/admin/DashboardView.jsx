'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { BOOKING_SELECT, friendlyError } from '@/lib/admin/data';
import { ACTIVE_STATUSES, dayRange, formatDay, todayInput } from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import BookingDrawer from './BookingDrawer';
import BookingList from './BookingList';
import { ErrorNote, Loading, PageHeader, Stat } from './ui';

function Block({ title, href, children }) {
  return (
    <section className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="font-sans text-sm font-semibold text-mata-900">{title}</h2>
        {href && (
          <Link href={href} className="text-xs text-pedra-700 underline-offset-4 hover:underline">
            Ver todos
          </Link>
        )}
      </div>
      {children}
    </section>
  );
}

export default function DashboardView() {
  const { profile, isAdmin } = useAdmin();
  const router = useRouter();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  const load = useCallback(async () => {
    const today = dayRange(todayInput());
    const week = new Date(Date.now() + 7 * 86400000).toISOString();
    const [requested, pending, todayList, weekCount] = await Promise.all([
      supabase.from('bookings').select(BOOKING_SELECT, { count: 'exact' }).eq('status', 'requested').order('created_at', { ascending: false }).limit(5),
      supabase.from('bookings').select(BOOKING_SELECT, { count: 'exact' }).eq('status', 'pending_deposit').order('starts_at').limit(5),
      supabase.from('bookings').select(BOOKING_SELECT).in('status', ACTIVE_STATUSES).gte('starts_at', today.from).lte('starts_at', today.to).order('starts_at'),
      supabase
        .from('bookings')
        .select('id', { count: 'exact', head: true })
        .in('status', ACTIVE_STATUSES)
        .gte('starts_at', new Date().toISOString())
        .lte('starts_at', week),
    ]);
    const failure = [requested, pending, todayList, weekCount].find((result) => result.error);
    setError(friendlyError(failure?.error));
    setData({
      requested: requested.data || [],
      requestedCount: requested.count,
      pending: pending.data || [],
      pendingCount: pending.count,
      today: todayList.data || [],
      weekCount: weekCount.count,
    });
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const greeting = profile?.full_name ? `Olá, ${profile.full_name.split(' ')[0]}` : 'Visão geral';

  return (
    <>
      <PageHeader
        title={greeting}
        description={`Hoje é ${formatDay(new Date().toISOString())}.`}
        actions={
          isAdmin && (
            <Link href="/admin/agendamentos/?novo=1" className="adm-btn-primary">
              + Novo agendamento
            </Link>
          )
        }
      />
      <ErrorNote>{error}</ErrorNote>
      {!data ? (
        <Loading />
      ) : (
        <div className="space-y-10">
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <Stat
              label="Pedidos para aprovar"
              value={data.requestedCount}
              tone={data.requestedCount ? 'text-amber-700' : undefined}
              onClick={() => router.push('/admin/agendamentos/?aba=pedidos')}
            />
            <Stat label="Aguardando sinal" value={data.pendingCount} onClick={() => router.push('/admin/agendamentos/?aba=sinal')} />
            <Stat label="Atendimentos hoje" value={data.today.length} />
            <Stat label="Próximos 7 dias" value={data.weekCount} onClick={() => router.push('/admin/agendamentos/?aba=proximos')} />
          </div>

          <Block title="Hoje">
            <BookingList bookings={data.today} onOpen={setSelected} showTherapist={isAdmin} empty="Nenhum atendimento hoje." />
          </Block>

          <div className="grid gap-10 xl:grid-cols-2">
            <Block title="Pedidos de horário" href="/admin/agendamentos/?aba=pedidos">
              <BookingList bookings={data.requested} onOpen={setSelected} showTherapist={isAdmin} compact empty="Nenhum pedido aguardando." />
            </Block>
            <Block title="Aguardando sinal" href="/admin/agendamentos/?aba=sinal">
              <BookingList bookings={data.pending} onOpen={setSelected} showTherapist={isAdmin} compact empty="Nenhuma reserva aguardando sinal." />
            </Block>
          </div>
        </div>
      )}

      <BookingDrawer
        booking={selected}
        onClose={() => setSelected(null)}
        onSaved={() => {
          setSelected(null);
          load();
        }}
      />
    </>
  );
}
