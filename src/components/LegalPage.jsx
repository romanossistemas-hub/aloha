import Link from 'next/link';
import FadeLetters from './FadeLetters';
import Logo from './Logo';
import { siteConfig } from '@/content/site.config';

export default function LegalPage({ locale, dict, doc }) {
  return (
    <>
      <header className="border-b border-mata-900/10 bg-areia-100">
        <div className="container-site flex items-center justify-between gap-6 py-6">
          <Link href={`/${locale}`} className="shrink-0">
            <Logo tone="dark" />
          </Link>
          <Link href={`/${locale}`} className="text-sm text-pedra-700 hover:text-mata-900">
            {dict.legal.backHome}
          </Link>
        </div>
      </header>

      <main className="bg-areia-50 py-20 sm:py-28">
        <article className="container-site max-w-[46rem]">
          <p className="eyebrow animate-fade-rise text-madeira-500">{dict.legal.updatedAt}</p>
          <FadeLetters as="h1" text={doc.title} delay={120} className="mt-5 text-display-sm text-mata-900" />
          <p
            className="mt-6 animate-fade-rise text-lg leading-relaxed text-pretty text-pedra-700"
            style={{ animationDelay: '280ms' }}
          >
            {doc.intro}
          </p>

          <div className="mt-14 space-y-10">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl text-mata-900">{section.heading}</h2>
                <p className="mt-3 text-pretty text-pedra-700">{section.body}</p>
              </section>
            ))}
          </div>

          <div className="mt-16 border-t border-mata-900/10 pt-8">
            <p className="text-sm text-pedra-700">
              {siteConfig.brandName} — {siteConfig.location[locale]}
            </p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-1 inline-block text-sm text-mata-700 hover:text-mata-900"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </article>
      </main>
    </>
  );
}
