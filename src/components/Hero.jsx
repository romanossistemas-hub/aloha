import Link from 'next/link';
import FadeLetters from './FadeLetters';
import NatureBackdrop from './NatureBackdrop';
import { siteConfig } from '@/content/site.config';
import { pageHref, routes } from '@/lib/routes';

export default function Hero({ locale, dict }) {
  return (
    <section className="grain relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-16 pt-40 sm:pb-24">
      <NatureBackdrop />

      <div className="container-site relative">
        <p
          className="eyebrow animate-fade-rise text-agua-200/80"
          style={{ animationDelay: '120ms' }}
        >
          {dict.hero.eyebrow}
        </p>

        <h1 className="mt-8 text-display-lg text-areia-100">
          <FadeLetters text={dict.hero.titleLine1} delay={280} step={130} duration={3.2} className="block" />
          <FadeLetters
            text={dict.hero.titleLine2}
            delay={280 + [...(dict.hero.titleLine1 || '')].length * 130 + 280}
            step={130}
            duration={3.2}
            className="block pl-[0.08em] italic text-areia-200/90"
          />
        </h1>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_auto] lg:items-end">
          <p
            className="max-w-prose animate-fade-rise text-lg leading-relaxed text-pretty text-areia-200/75"
            style={{ animationDelay: '560ms' }}
          >
            {dict.hero.lead}
          </p>

          <div
            className="flex animate-fade-rise flex-col gap-3 sm:flex-row lg:justify-end"
            style={{ animationDelay: '700ms' }}
          >
            <Link
              href={pageHref(locale, routes.booking)}
              className="btn bg-areia-100 text-mata-900 hover:bg-areia-200"
            >
              {dict.hero.primaryCta}
            </Link>
            <Link href={pageHref(locale, routes.therapists)} className="btn-light">
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>

        <div
          className="mt-16 animate-fade-rise border-t border-areia-100/15 pt-6"
          style={{ animationDelay: '840ms' }}
        >
          <div className="flex flex-col gap-2 text-sm text-areia-200/55 sm:flex-row sm:items-center sm:justify-between">
            <p>{dict.hero.note}</p>
            <p className="hidden sm:block">{siteConfig.location[locale]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
