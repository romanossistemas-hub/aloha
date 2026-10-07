'use client';

import { useEffect } from 'react';
import { STATUS } from '@/lib/admin/format';

export function StatusBadge({ status }) {
  const info = STATUS[status] || { label: status, className: 'bg-stone-100 text-stone-700 ring-stone-300' };
  return (
    <span className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${info.className}`}>
      {info.label}
    </span>
  );
}

export function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-sans text-2xl font-medium text-mata-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-pedra-700">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Field({ label, hint, className = '', children }) {
  return (
    <label className={`block ${className}`}>
      <span className="adm-label">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-pedra-500">{hint}</span>}
    </label>
  );
}

export function Section({ title, children, className = '' }) {
  return (
    <section className={`space-y-4 ${className}`}>
      {title && <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-pedra-700">{title}</h3>}
      {children}
    </section>
  );
}

export function ErrorNote({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-900">
      {children}
    </p>
  );
}

export function Notice({ children }) {
  if (!children) return null;
  return (
    <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-900">
      {children}
    </p>
  );
}

export function Loading({ label = 'Carregando…' }) {
  return (
    <div className="flex items-center gap-3 py-10 text-sm text-pedra-700" role="status">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-mata-600 border-t-transparent" aria-hidden="true" />
      {label}
    </div>
  );
}

export function Empty({ children }) {
  return <p className="rounded-xl border border-dashed border-mata-900/15 px-4 py-8 text-center text-sm text-pedra-700">{children}</p>;
}

export function Drawer({ open, title, subtitle, onClose, footer, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button type="button" aria-label="Fechar" className="absolute inset-0 bg-mata-950/40" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label={title} className="relative flex h-full w-full max-w-2xl flex-col bg-areia-50 shadow-2xl">
        <header className="flex items-start justify-between gap-4 border-b border-mata-900/10 px-6 py-4">
          <div>
            <h2 className="font-sans text-lg font-medium text-mata-900">{title}</h2>
            {subtitle && <div className="mt-0.5 text-sm text-pedra-700">{subtitle}</div>}
          </div>
          <button type="button" onClick={onClose} className="adm-btn-ghost px-2.5 py-1.5" aria-label="Fechar">
            ✕
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-mata-900/10 bg-white px-6 py-3">{footer}</footer>}
      </div>
    </div>
  );
}

export function Stat({ label, value, tone = 'text-mata-900', onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`adm-card px-5 py-4 text-left ${onClick ? 'transition-colors hover:border-mata-600/40 hover:bg-areia-50' : ''}`}
    >
      <p className="text-xs font-medium text-pedra-700">{label}</p>
      <p className={`mt-1 font-sans text-3xl font-medium ${tone}`}>{value ?? '—'}</p>
    </Tag>
  );
}
