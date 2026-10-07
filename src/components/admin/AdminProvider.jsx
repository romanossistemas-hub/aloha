'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/lib/supabase/client';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  // undefined = ainda carregando; null = sem sessao / sem perfil.
  const [session, setSession] = useState(undefined);
  const [profile, setProfile] = useState(undefined);
  const [therapists, setTherapists] = useState([]);
  const [therapistsLoaded, setTherapistsLoaded] = useState(false);
  const [recovering, setRecovering] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setSession(null);
      return undefined;
    }
    // Link de convite ou de "esqueci a senha": a pessoa cria a senha antes de entrar.
    if (/type=(recovery|invite)/.test(window.location.hash)) setRecovering(true);
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      if (event === 'PASSWORD_RECOVERY') setRecovering(true);
      setSession(next);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user?.id;
  const sessionLoading = session === undefined;

  useEffect(() => {
    if (!userId) {
      setProfile(sessionLoading ? undefined : null);
      return;
    }
    setProfile(undefined);
    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data }) => setProfile(data || null));
  }, [userId, sessionLoading]);

  const hasAccess = profile?.role === 'admin' || (profile?.role === 'therapist' && Boolean(profile.therapist_id));

  const reloadTherapists = useCallback(async () => {
    const { data } = await supabase.from('therapists').select('*').order('sort_order').order('name');
    setTherapists(data || []);
    setTherapistsLoaded(true);
    return data || [];
  }, []);

  useEffect(() => {
    if (hasAccess) reloadTherapists();
  }, [hasAccess, reloadTherapists]);

  const value = useMemo(
    () => ({
      session,
      profile,
      hasAccess,
      isAdmin: profile?.role === 'admin',
      therapists,
      therapistsLoaded,
      reloadTherapists,
      recovering,
      setRecovering,
    }),
    [session, profile, hasAccess, therapists, therapistsLoaded, reloadTherapists, recovering]
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export const useAdmin = () => useContext(AdminContext);
