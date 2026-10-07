import Link from 'next/link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import TherapistPortrait from './TherapistPortrait';
import { getTherapists } from '@/lib/therapists';
import { pageHref, routes, therapistHref } from '@/lib/routes';

export default async function TherapistsPreview({ locale, dict }) {
  const t = dict.therapists;
  const therapists = await getTherapists();

  return (
    <section className="section bg-areia-50">
      <div className="container-site">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
          <Reveal delay={200} className="shrink-0">
            <Link href={pageHref(locale, routes.therapists)} className="btn-ghost">
              {t.allTherapists}
            </Link>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2 lg:gap-16">
          {therapists.map((therapist, index) => {
            const firstName = therapist.name.split(' ')[0];
            return (
              <Reveal key={therapist.id} as="article" delay={index * 140}>
                <Link href={therapistHref(locale, therapist.id)} className="group block">
                  <div className="overflow-hidden rounded-2xl">
                    <div className="transition-transform duration-700 ease-calm group-hover:scale-[1.02]">
                      <TherapistPortrait therapist={therapist} withWorkPhoto={false} />
                    </div>
                  </div>
                  <p className="eyebrow mt-7 text-madeira-500">{therapist.role[locale]}</p>
                  <h3 className="mt-3 text-3xl text-mata-900">{therapist.name}</h3>
                  <p className="mt-3 text-sm text-pedra-700">
                    {therapist.techniques[locale].slice(0, 4).join(' · ')}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-mata-700 transition-colors group-hover:text-mata-900">
                    {t.viewProfile.replace('{name}', firstName)}
                    <span aria-hidden="true" className="transition-transform duration-500 ease-calm group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
