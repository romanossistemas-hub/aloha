import Reveal from './Reveal';
import TherapistPortrait from './TherapistPortrait';

export default function TherapistProfile({ locale, dict, therapist }) {
  const t = dict.therapists;
  const firstName = therapist.name.split(' ')[0];
  const intro = therapist.bioIntro?.[locale];
  const workTitle = therapist.bioWorkTitle?.[locale];
  const paragraphs = therapist.bio?.[locale] || [];

  return (
    <section className="section bg-areia-50">
      <div className="container-site grid items-start gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <Reveal className="mx-auto w-full max-w-md lg:sticky lg:top-28 lg:max-w-none">
          <TherapistPortrait therapist={therapist} workAlt={t.workPhotoAlt} priority />
        </Reveal>

        <div>
          <Reveal as="h2" className="eyebrow text-madeira-500">
            {t.bioTitle}
          </Reveal>

          {intro ? (
            <Reveal as="p" className="mt-6 max-w-prose text-lg leading-relaxed text-pretty text-mata-900">
              {intro}
            </Reveal>
          ) : null}

          {workTitle ? (
            <Reveal as="h3" delay={80} className="eyebrow mt-12 text-madeira-500">
              {workTitle}
            </Reveal>
          ) : null}

          <div className={workTitle || intro ? 'mt-6 space-y-5' : 'mt-6 space-y-5'}>
            {paragraphs.map((paragraph, index) => (
              <Reveal
                key={paragraph.slice(0, 24)}
                as="p"
                delay={(index + 1) * 100}
                className="max-w-prose text-lg leading-relaxed text-pretty text-pedra-700"
              >
                {paragraph}
              </Reveal>
            ))}
          </div>

          {!therapist.services?.length && (
            <Reveal delay={200}>
              <h2 className="eyebrow mt-12 text-madeira-500">{t.techniquesTitle}</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {therapist.techniques[locale].map((technique) => (
                  <li
                    key={technique}
                    className="rounded-full border border-mata-900/15 bg-areia-100/60 px-4 py-1.5 text-sm text-mata-800"
                  >
                    {technique}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={260} className="mt-12 flex flex-wrap items-center gap-4">
            <a href="#agendar" data-therapist={therapist.id} className="btn-primary">
              {t.bookWith} {firstName}
            </a>
            {therapist.instagram ? (
              <a href={therapist.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                Instagram {therapist.instagramHandle || ''}
              </a>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
