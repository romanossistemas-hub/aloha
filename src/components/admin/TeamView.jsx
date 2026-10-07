'use client';

import { useCallback, useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { friendlyError } from '@/lib/admin/data';
import { formatDate } from '@/lib/admin/format';
import { useAdmin } from './AdminProvider';
import { Empty, ErrorNote, Loading, Notice, PageHeader } from './ui';

export default function TeamView() {
  const { isAdmin, therapists, session } = useAdmin();
  const [profiles, setProfiles] = useState(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const load = useCallback(async () => {
    const { data, error: loadError } = await supabase.from('profiles').select('*').order('created_at');
    setError(friendlyError(loadError));
    setProfiles(data || []);
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  if (!isAdmin) return <Empty>Só administradores gerenciam a equipe.</Empty>;

  const update = async (profile, changes) => {
    setError('');
    setNotice('');
    const next = { ...changes };
    if (next.role && next.role !== 'therapist') next.therapist_id = null;
    const { error: updateError } = await supabase.from('profiles').update(next).eq('id', profile.id);
    if (updateError) return setError(friendlyError(updateError));
    setNotice(`Acesso de ${profile.full_name || profile.email} atualizado.`);
    load();
  };

  return (
    <>
      <PageHeader title="Equipe" description="Quem pode entrar no painel e o que cada pessoa vê." />

      <div className="adm-card mb-6 space-y-2 px-5 py-4 text-sm text-pedra-700">
        <p className="font-medium text-mata-900">Como adicionar alguém</p>
        <p>
          No Supabase, abra <strong>Authentication → Users → Invite user</strong> e informe o e-mail. A pessoa recebe um convite, cria a senha e
          aparece aqui como <em>pendente</em>. Depois, escolha o acesso:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Terapeuta</strong>: vê e atualiza só os próprios agendamentos e os clientes que agendaram com ela/ele. Vincule ao cadastro
            do terapeuta.
          </li>
          <li>
            <strong>Administrador</strong>: vê tudo, cria agendamentos, cadastra clientes e terapeutas e libera acessos.
          </li>
        </ul>
      </div>

      <div className="mb-4 space-y-2">
        <ErrorNote>{error}</ErrorNote>
        <Notice>{notice}</Notice>
      </div>

      {!profiles ? (
        <Loading />
      ) : (
        <ul className="adm-card divide-y divide-mata-900/5">
          {profiles.map((profile) => {
            const self = profile.id === session.user.id;
            return (
              <li key={profile.id} className="grid gap-3 px-4 py-3 text-sm sm:grid-cols-[1fr_13rem_13rem] sm:items-center">
                <span className="min-w-0">
                  <span className="block truncate font-medium">
                    {profile.full_name || profile.email}
                    {self && <span className="font-normal text-pedra-700"> (você)</span>}
                  </span>
                  <span className="block truncate text-xs text-pedra-700">
                    {profile.email} · desde {formatDate(profile.created_at)}
                  </span>
                </span>
                <select
                  className="adm-input"
                  aria-label={`Acesso de ${profile.email}`}
                  value={profile.role}
                  disabled={self}
                  onChange={(event) => update(profile, { role: event.target.value })}
                >
                  <option value="pending">Pendente (sem acesso)</option>
                  <option value="therapist">Terapeuta</option>
                  <option value="admin">Administrador</option>
                </select>
                {profile.role === 'therapist' ? (
                  <select
                    className={`adm-input ${profile.therapist_id ? '' : 'border-amber-400'}`}
                    aria-label={`Terapeuta vinculado a ${profile.email}`}
                    value={profile.therapist_id || ''}
                    onChange={(event) => update(profile, { therapist_id: event.target.value || null })}
                  >
                    <option value="">Vincular a…</option>
                    {therapists.map((therapist) => (
                      <option key={therapist.id} value={therapist.id}>
                        {therapist.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="hidden sm:block" />
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
