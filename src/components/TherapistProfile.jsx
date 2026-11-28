import FadeLetters from './FadeLetters';
import Reveal from './Reveal';
import TherapistPortrait from './TherapistPortrait';

function AboutFlyer({ therapist, firstName, intro, workTitle, paragraphs, t }) {
  const [givenName, ...family] = therapist.name.split(' ');
  const familyName = family.join(' ');

  return (
    <section className="bg-areia-50">
      <Reveal className="relative isolate w-full overflow-hidden bg-mata-800">
        <div className="relative aspect-[4/5] w-full sm:aspect-[5/4]">
          {therapist.photo ? (
            <img
              src={therapist.photo}
              alt={therapist.name}
              className="absolute inset-0 h-full w-full object-cover object-[80%_12%]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-mata-700 via-mata-800 to-mata-950" />
          )}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-mata-800/55 from-[6%] via-mata-800/30 via-[38%] to-transparent"
            aria-hidden="true"
          />
          <div className="relative z-[1] flex h-full items-center">
            <div className="container-site w-full py-12 sm:py-16">
              <div className="max-w-[15rem] sm:max-w-[18rem] lg:max-w-xs [text-shadow:0_1px_18px_rgba(20,40,28,0.45)]">
                <p className="font-serif text-xl italic text-areia-100 sm:text-2xl">{t.bioTitle}</p>
                <h2 className="mt-1 font-serif text-[clamp(2.6rem,7vw,4.6rem)] font-light leading-[0.92] text-areia-50">
                  <FadeLetters text={givenName} delay={80} className="block" />
                  {familyName ? <FadeLetters text={familyName} delay={200} className="block" /> : null}
                </h2>
                {intro ? (
                  <p className="mt-5 max-w-[14rem] font-serif text-xl leading-snug text-areia-50 sm:max-w-[16rem] sm:text-2xl">
                    {intro}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="container-site py-section">
        {workTitle ? (
          <h3 className="font-serif text-4xl font-light italic text-mata-900">{workTitle}</h3>
        ) : null}
        <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed text-pretty text-pedra-700">
          {paragraphs.map((paragraph, index) => (
            <p
              key={paragraph.slice(0, 24)}
              className={index === paragraphs.length - 1 ? 'font-medium text-mata-900' : ''}
            >
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#agendar" data-therapist={therapist.id} className="btn-primary">
            {t.bookWith} {firstName}
          </a>
          {therapist.instagram ? (
            <a href={therapist.instagram} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Instagram {therapist.instagramHandle || ''}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function TherapistProfile({ locale, dict, therapist }) {
  const t = dict.therapists;
  const firstName = therapist.name.split(' ')[0];
  const intro = therapist.bioIntro?.[locale];
  const workTitle = therapist.bioWorkTitle?.[locale];
  const paragraphs = therapist.bio?.[locale] || [];

  if (therapist.id === 'renato') {
    return (
      <AboutFlyer
        therapist={therapist}
        firstName={firstName}
        intro={intro}
        workTitle={workTitle}
        paragraphs={paragraphs}
        t={t}
      />
    );
  }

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

          <div className="mt-6 space-y-5">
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
