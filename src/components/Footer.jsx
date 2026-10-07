import Link from 'next/link';
import Logo from './Logo';
import { siteConfig } from '@/content/site.config';
import { pageHref, routes } from '@/lib/routes';

export default function Footer({ locale, dict }) {
  const year = new Date().getFullYear();

  const nav = [
    { href: pageHref(locale), label: dict.nav.home },
    { href: pageHref(locale, routes.therapists), label: dict.nav.therapists },
    { href: pageHref(locale, routes.booking), label: dict.nav.cta },
    { href: pageHref(locale, routes.events), label: dict.nav.events },
    { href: pageHref(locale, routes.about), label: dict.nav.about },
    { href: `${pageHref(locale, routes.about)}#faq`, label: 'FAQ' },
    { href: pageHref(locale, routes.contact), label: dict.nav.contact },
  ];

  const legal = [
    { href: `/${locale}/politica-de-privacidade`, label: dict.footer.privacy },
    { href: `/${locale}/termos-de-uso`, label: dict.footer.terms },
    { href: `/${locale}/cancelamento-e-reembolso`, label: dict.footer.cancellation },
  ];

  return (
    <footer className="bg-mata-950 pb-10 pt-section text-areia-200/70">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo variant="stacked" tone="light" className="w-44" />
            <p className="mt-8 max-w-measure text-sm text-pretty">{dict.footer.about}</p>
            <p className="mt-5 text-sm text-areia-200/50">{siteConfig.location[locale]}</p>
          </div>

          <nav aria-label={dict.footer.navTitle}>
            <h2 className="eyebrow text-areia-200/45">{dict.footer.navTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm transition-colors hover:text-areia-100">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={dict.footer.legalTitle}>
            <h2 className="eyebrow text-areia-200/45">{dict.footer.legalTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              {legal.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm transition-colors hover:text-areia-100">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-areia-200/45">{dict.footer.followTitle}</h2>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a
                  href={siteConfig.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm transition-colors hover:text-areia-100"
                >
                  Instagram {siteConfig.contact.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="text-sm transition-colors hover:text-areia-100"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-areia-100/10 pt-6 text-xs text-areia-200/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brandName}. {dict.footer.rights}
          </p>
          <p>{dict.footer.brandNote}</p>
        </div>
      </div>
    </footer>
  );
}
