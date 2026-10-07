'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/content/site.config';
import { supabase, supabaseConfigured } from '@/lib/supabase/client';
import { useAdmin } from './AdminProvider';
import PasswordForm from './PasswordForm';
import { Drawer, Loading } from './ui';

const nav = [
  { href: '/admin/', label: 'Visão geral' },
  { href: '/admin/agendamentos/', label: 'Agendamentos' },
  { href: '/admin/clientes/', label: 'Clientes' },
  { href: '/admin/terapeutas/', label: 'Terapeutas' },
  { href: '/admin/equipe/', label: 'Equipe', adminOnly: true },
];

function Centered({ children }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-areia-100 px-6">
      <div className="adm-card w-full max-w-md px-7 py-8 text-sm leading-relaxed text-mata-900">{children}</div>
    </div>
  );
}

export function SetupNotice() {
  return (
    <Centered>
      <h1 className="font-sans text-lg font-medium">Painel ainda não conectado</h1>
      <p className="mt-3 text-pedra-700">
        Defina <code className="rounded bg-areia-100 px-1">NEXT_PUBLIC_SUPABASE_URL</code> e{' '}
        <code className="rounded bg-areia-100 px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> no <code>.env.local</code> (e nas variáveis de
        build da Cloudflare) e gere o site de novo. O passo a passo está no README.
      </p>
    </Centered>
  );
}

const signOut = async (router) => {
  await supabase.auth.signOut();
  router.replace('/admin/login/');
};

export default function AdminShell({ children }) {
  const { session, profile, hasAccess, isAdmin } = useAdmin();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);

  useEffect(() => {
    if (session === null) router.replace('/admin/login/');
  }, [session, router]);

  useEffect(() => setMenuOpen(false), [pathname]);

  if (!supabaseConfigured) return <SetupNotice />;
  if (!session || profile === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-areia-100">
        <Loading />
      </div>
    );
  }

  if (!hasAccess) {
    return (
      <Centered>
        <h1 className="font-sans text-lg font-medium">Acesso aguardando liberação</h1>
        <p className="mt-3 text-pedra-700">
          Você entrou como <strong>{session.user.email}</strong>, mas um administrador ainda precisa liberar seu acesso
          {profile?.role === 'therapist' ? ' e vincular seu usuário a um terapeuta' : ''}.
        </p>
        <button type="button" className="adm-btn-ghost mt-6" onClick={() => signOut(router)}>
          Sair
        </button>
      </Centered>
    );
  }

  const items = nav.filter((item) => !item.adminOnly || isAdmin);
  const isActive = (href) => (href === '/admin/' ? pathname === '/admin' || pathname === '/admin/' : pathname.startsWith(href.slice(0, -1)));

  const navList = (
    <nav aria-label="Painel" className="space-y-1">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={isActive(item.href) ? 'page' : undefined}
          className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
            isActive(item.href) ? 'bg-areia-100/15 text-areia-50' : 'text-areia-200/75 hover:bg-areia-100/10 hover:text-areia-50'
          }`}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );

  const account = (
    <div className="space-y-2 border-t border-areia-100/10 pt-4 text-sm">
      <p className="truncate text-areia-100">{profile.full_name || session.user.email}</p>
      <p className="text-xs text-areia-200/60">{isAdmin ? 'Administrador' : 'Terapeuta'}</p>
      <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs">
        <button type="button" className="text-areia-200/75 underline-offset-4 hover:text-areia-50 hover:underline" onClick={() => setPasswordOpen(true)}>
          Alterar senha
        </button>
        <button type="button" className="text-areia-200/75 underline-offset-4 hover:text-areia-50 hover:underline" onClick={() => signOut(router)}>
          Sair
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-areia-100 font-sans text-mata-900 lg:flex">
      <aside className="hidden w-60 shrink-0 flex-col justify-between bg-mata-900 px-4 py-6 lg:sticky lg:top-0 lg:flex lg:h-screen">
        <div className="space-y-8">
          <div className="px-3">
            <p className="font-serif text-xl text-areia-50">{siteConfig.brandName}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-areia-200/60">Painel</p>
          </div>
          {navList}
        </div>
        <div className="px-3">
          {account}
          <a href="/" className="mt-4 block text-xs text-areia-200/60 hover:text-areia-50">
            Ver o site ↗
          </a>
        </div>
      </aside>

      <header className="sticky top-0 z-40 flex items-center justify-between bg-mata-900 px-4 py-3 lg:hidden">
        <p className="font-serif text-lg text-areia-50">{siteConfig.brandName} · Painel</p>
        <button
          type="button"
          className="rounded-lg border border-areia-100/25 px-3 py-1.5 text-sm text-areia-100"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
      </header>
      {menuOpen && <div className="space-y-4 bg-mata-900 px-4 pb-5 lg:hidden">{navList}{account}</div>}

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 lg:py-8">{children}</main>

      <Drawer open={passwordOpen} title="Alterar senha" onClose={() => setPasswordOpen(false)}>
        <div className="max-w-sm">
          <PasswordForm />
        </div>
      </Drawer>
    </div>
  );
}
