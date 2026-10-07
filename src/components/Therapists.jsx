import Link from 'next/link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TherapistPortrait from './TherapistPortrait';
import { getTherapists } from '@/lib/therapists';
import { bookingHref, therapistHref } from '@/lib/routes';

export default async function Therapists({ locale, dict, showHeading = true }) {
  const t = dict.therapists;
  const therapists = await getTherapists();

  return (
    <section id="terapeutas" className="section bg-areia-50">
      <div className="container-site">
        {showHeading ? <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} /> : null}

        <div className={`space-y-20 lg:space-y-28 ${showHeading ? 'mt-16' : ''}`}>
          {therapists.map((therapist, index) => {
            const firstName = therapist.name.split(' ')[0];
            return (
              <Reveal
                key={therapist.id}
                as="article"
                className={`grid items-center gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-20 ${
                  index % 2 ? 'lg:[&>*:first-child]:order-2' : ''
                }`}
              >
                <Link href={therapistHref(locale, therapist.id)} className="mx-auto block w-full max-w-sm lg:max-w-none">
                  <TherapistPortrait therapist={therapist} workAlt={t.workPhotoAlt} />
                </Link>

                <div>
                  <p className="eyebrow text-madeira-500">{therapist.role[locale]}</p>
                  <h2 className="mt-4 text-display-sm text-mata-900">
                    <Link href={therapistHref(locale, therapist.id)} className="transition-colors hover:text-mata-700">
                      {therapist.name}
                    </Link>
                  </h2>

                  <p className="mt-6 max-w-prose text-pretty text-pedra-700">{therapist.bio[locale][0]}</p>

                  <h3 className="mt-8 font-sans text-xs font-medium uppercase tracking-[0.18em] text-pedra-500">
                    {t.techniquesTitle}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {therapist.techniques[locale].map((technique) => (
                      <li
                        key={technique}
                        className="rounded-full border border-mata-900/15 bg-areia-100/60 px-4 py-1.5 text-sm text-mata-800"
                      >
                        {technique}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-10 flex flex-wrap items-center gap-4">
                    <Link href={bookingHref(locale, therapist.id)} className="btn-primary">
                      {t.bookWith} {firstName}
                    </Link>
                    <Link href={therapistHref(locale, therapist.id)} className="btn-ghost">
                      {t.viewProfile.replace('{name}', firstName)}
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
