'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/content/site.config';
import { supabase, supabaseConfigured } from '@/lib/supabase/client';
import { useAdmin } from './AdminProvider';
import { SetupNotice } from './AdminShell';
import PasswordForm from './PasswordForm';
import { ErrorNote, Field, Notice } from './ui';

export default function LoginView() {
  const { session, recovering, setRecovering } = useAdmin();
  const router = useRouter();
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (session && !recovering) router.replace('/admin/');
  }, [session, recovering, router]);

  if (!supabaseConfigured) return <SetupNotice />;

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setNotice('');
    setBusy(true);

    if (mode === 'login') {
      const { error: signInError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (signInError) setError(signInError.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : signInError.message);
    } else {
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/admin/login/`,
      });
      if (resetError) setError(resetError.message);
      else setNotice('Se o e-mail estiver cadastrado, chega um link para criar uma nova senha.');
    }
    setBusy(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-mata-900 px-6 font-sans">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="font-serif text-3xl text-areia-50">{siteConfig.brandName}</p>
          <p className="mt-1 text-xs uppercase tracking-[0.24em] text-areia-200/60">Painel</p>
        </div>

        <div className="adm-card px-6 py-7">
          {recovering ? (
            <>
              <h1 className="mb-4 font-sans text-base font-medium text-mata-900">Crie sua nova senha</h1>
              <PasswordForm
                submitLabel="Salvar e entrar"
                onDone={() => {
                  setRecovering(false);
                  router.replace('/admin/');
                }}
              />
            </>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <h1 className="font-sans text-base font-medium text-mata-900">{mode === 'login' ? 'Entrar' : 'Recuperar senha'}</h1>
              <Field label="E-mail">
                <input type="email" autoComplete="email" className="adm-input" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </Field>
              {mode === 'login' && (
                <Field label="Senha">
                  <input
                    type="password"
                    autoComplete="current-password"
                    className="adm-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </Field>
              )}
              <ErrorNote>{error}</ErrorNote>
              <Notice>{notice}</Notice>
              <button type="submit" className="adm-btn-primary w-full" disabled={busy}>
                {busy ? 'Aguarde…' : mode === 'login' ? 'Entrar' : 'Enviar link'}
              </button>
              <button
                type="button"
                className="w-full text-center text-xs text-pedra-700 underline-offset-4 hover:underline"
                onClick={() => {
                  setMode(mode === 'login' ? 'reset' : 'login');
                  setError('');
                  setNotice('');
                }}
              >
                {mode === 'login' ? 'Esqueci minha senha' : 'Voltar para o login'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
