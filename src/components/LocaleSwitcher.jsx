'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { locales, localeShortNames } from '@/i18n/config';

export default function LocaleSwitcher({ current, label, tone = 'dark' }) {
  const pathname = usePathname() || `/${current}`;
  const segments = pathname.split('/');

  const hrefFor = (locale) => {
    const next = [...segments];
    next[1] = locale;
    return next.join('/') || `/${locale}`;
  };

  const isLight = tone === 'light';
  const base = isLight
    ? 'text-areia-100/60 hover:text-areia-100'
    : 'text-mata-900/50 hover:text-mata-900';
  const active = isLight ? 'text-areia-100' : 'text-mata-900';

  return (
    <div className="flex items-center gap-1.5" aria-label={label}>
      {locales.map((locale, index) => (
        <span key={locale} className="flex items-center gap-1.5">
          {index > 0 ? (
            <span className={`text-xs ${active} opacity-30`} aria-hidden="true">
              /
            </span>
          ) : null}
          <Link
            href={hrefFor(locale)}
            hrefLang={locale}
            aria-current={locale === current ? 'true' : undefined}
            className={`text-xs font-medium tracking-[0.12em] transition-colors duration-300 ${
              locale === current ? active : base
            }`}
          >
            {localeShortNames[locale]}
          </Link>
        </span>
      ))}
    </div>
  );
}
