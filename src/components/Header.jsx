'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LocaleSwitcher from './LocaleSwitcher';
import Logo from './Logo';
import { siteConfig } from '@/content/site.config';
import { pageHref, routes } from '@/lib/routes';

export default function Header({ locale, dict }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || '';

  const links = [
    { href: pageHref(locale, routes.therapists), label: dict.nav.therapists },
    { href: pageHref(locale, routes.events), label: dict.nav.events },
    { href: pageHref(locale, routes.about), label: dict.nav.about },
  ];

  const mobileLinks = [
    { href: pageHref(locale), label: dict.nav.home },
    ...links,
    { href: pageHref(locale, routes.booking), label: dict.nav.cta },
    { href: pageHref(locale, routes.contact), label: dict.nav.contact },
  ];

  const isActive = (href) => {
    const target = href.replace(/\/$/, '');
    return target !== `/${locale}` && pathname.replace(/\/$/, '').startsWith(target);
  };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Sobre o hero o header e transparente com texto claro; depois inverte.
  const light = !scrolled && !open;

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-mata-800 focus:px-5 focus:py-2 focus:text-sm focus:text-areia-100"
      >
        {dict.nav.skipToContent}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-calm ${
          scrolled
            ? 'border-b border-mata-900/10 bg-areia-50/85 py-3 backdrop-blur-md'
            : 'border-b border-transparent py-6'
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <Link href={pageHref(locale)} className="relative block shrink-0">
            <Logo
              tone="light"
              priority
              className={`transition-opacity duration-500 ${light ? 'opacity-100' : 'opacity-0'}`}
            />
            <Logo
              tone="dark"
              priority
              className={`absolute inset-0 transition-opacity duration-500 ${
                light ? 'opacity-0' : 'opacity-100'
              }`}
            />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label={dict.nav.menu}>
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`relative text-[0.82rem] tracking-wide transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-current after:transition-all after:duration-500 ${
                    active ? 'after:w-full' : 'after:w-0'
                  } ${
                    light
                      ? `${active ? 'text-areia-100' : 'text-areia-100/75'} hover:text-areia-100`
                      : `${active ? 'text-mata-900' : 'text-mata-900/65'} hover:text-mata-900`
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <LocaleSwitcher
              current={locale}
              label={dict.common.languageLabel}
              tone={light ? 'light' : 'dark'}
            />

            <Link
              href={pageHref(locale, routes.booking)}
              className={`hidden rounded-full px-5 py-2.5 text-[0.8rem] font-medium tracking-wide transition-all duration-500 sm:inline-flex ${
                light
                  ? 'border border-areia-100/40 text-areia-100 hover:bg-areia-100 hover:text-mata-900'
                  : 'bg-mata-800 text-areia-100 hover:bg-mata-700'
              }`}
            >
              {dict.nav.cta}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? dict.nav.close : dict.nav.menu}
              className={`flex h-10 w-10 items-center justify-center lg:hidden ${
                light ? 'text-areia-100' : 'text-mata-900'
              }`}
            >
              <span className="relative block h-3 w-6">
                <span
                  className={`absolute left-0 block h-px w-6 bg-current transition-all duration-400 ease-calm ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 block h-px w-6 bg-current transition-all duration-400 ease-calm ${
                    open ? 'top-1.5 -rotate-45' : 'top-3'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <div
        id="menu-mobile"
        hidden={!open}
        className="fixed inset-0 z-40 bg-areia-50 px-6 pb-10 pt-28 lg:hidden"
      >
        <nav className="flex flex-col" aria-label={dict.nav.menu}>
          {mobileLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={
                pathname.replace(/\/$/, '') === link.href.replace(/\/$/, '') || isActive(link.href)
                  ? 'page'
                  : undefined
              }
              className="border-b border-mata-900/10 py-5 font-serif text-3xl font-light text-mata-900 aria-[current=page]:text-madeira-500"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="mt-10 max-w-measure text-sm text-pedra-700">{siteConfig.location[locale]}</p>
      </div>
    </>
  );
}
