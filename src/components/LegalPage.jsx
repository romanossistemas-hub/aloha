import Link from 'next/link';
import { siteConfig } from '@/content/site.config';

export default function LegalPage({ locale, dict, doc }) {
  return (
    <>
      <header className="border-b border-mata-900/10 bg-areia-100">
        <div className="container-site flex items-center justify-between gap-6 py-6">
          <Link
            href={`/${locale}`}
            className="font-serif text-xl leading-none tracking-[0.06em] text-mata-900"
          >
            <span className="font-medium">{siteConfig.brandNameParts[0]}</span>{' '}
            <span className="font-light italic">{siteConfig.brandNameParts[1]}</span>
          </Link>
          <Link href={`/${locale}`} className="text-sm text-pedra-700 hover:text-mata-900">
            {dict.legal.backHome}
          </Link>
        </div>
      </header>

      <main className="bg-areia-50 py-20 sm:py-28">
        <article className="container-site max-w-[46rem]">
          <p className="eyebrow text-madeira-500">{dict.legal.updatedAt}</p>
          <h1 className="mt-5 text-display-sm text-mata-900">{doc.title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-pretty text-pedra-700">{doc.intro}</p>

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
