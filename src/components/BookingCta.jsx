import Link from 'next/link';
import Reveal from './Reveal';
import { pageHref, routes } from '@/lib/routes';

export default function BookingCta({ locale, dict }) {
  const t = dict.booking;

  return (
    <section className="section bg-areia-50">
      <div className="container-site">
        <Reveal className="grain relative overflow-hidden rounded-3xl bg-mata-900 px-8 py-14 sm:px-14 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-madeira-300/10 blur-[90px]" aria-hidden="true" />
          <div className="relative grid gap-10 lg:grid-cols-[1.2fr_auto] lg:items-end">
            <div className="max-w-prose">
              <p className="eyebrow text-agua-200">{t.eyebrow}</p>
              <h2 className="mt-5 text-display-sm text-areia-100">{t.title}</h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-areia-200/75">{t.intro}</p>
              <p className="mt-4 text-sm text-areia-200/55">{t.steps[2]}</p>
            </div>
            <Link
              href={pageHref(locale, routes.booking)}
              className="btn shrink-0 bg-areia-100 text-mata-900 hover:bg-areia-200"
            >
              {t.ctaButton}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
