import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig } from '@/content/site.config';

export default function Retreats({ dict }) {
  const bookingOpen = siteConfig.phases.lodgingBooking;

  return (
    <section id="retiros" className="grain relative overflow-hidden bg-mata-800 py-section">
      <div className="absolute -left-32 top-1/3 h-[32rem] w-[32rem] rounded-full bg-madeira-300/10 blur-[130px]" />

      <div className="container-site relative">
        <SectionHeading
          eyebrow={dict.retreats.eyebrow}
          title={dict.retreats.title}
          intro={dict.retreats.intro}
          tone="light"
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal as="h3" className="eyebrow text-agua-200">
              {dict.retreats.includedTitle}
            </Reveal>
            <ul className="mt-6">
              {dict.retreats.included.map((item, index) => (
                <Reveal
                  key={item}
                  as="li"
                  delay={index * 90}
                  className="flex gap-4 border-b border-areia-100/12 py-4 text-areia-200/80"
                >
                  <span aria-hidden="true" className="mt-3 h-1 w-1 shrink-0 rounded-full bg-agua-400" />
                  <span className="text-pretty">{item}</span>
                </Reveal>
              ))}
            </ul>
            <Reveal as="p" delay={480} className="mt-6 text-sm text-areia-200/55">
              {dict.retreats.priceNote}
            </Reveal>
          </div>

          <div className="flex flex-col gap-6">
            <Reveal className="rounded-2xl border border-areia-100/15 bg-mata-950/35 p-7">
              <h3 className="font-serif text-xl text-areia-100">{dict.retreats.exitPlanTitle}</h3>
              <p className="mt-3 text-pretty text-areia-200/70">{dict.retreats.exitPlanBody}</p>
            </Reveal>

            <Reveal
              delay={120}
              className="rounded-2xl border border-areia-100/15 bg-mata-950/35 p-7"
            >
              <h3 className="font-serif text-xl text-areia-100">{dict.retreats.noAlcoholTitle}</h3>
              <p className="mt-3 text-pretty text-areia-200/70">{dict.retreats.noAlcoholBody}</p>
            </Reveal>

            <Reveal delay={200}>
              <h3 className="eyebrow text-agua-200">{dict.retreats.extrasTitle}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {dict.retreats.extras.map((extra) => (
                  <li
                    key={extra}
                    className="rounded-full border border-areia-100/20 px-4 py-1.5 text-xs tracking-wide text-areia-200/70"
                  >
                    {extra}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal
          delay={240}
          className="mt-16 flex flex-col gap-6 border-t border-areia-100/15 pt-10 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="max-w-prose">
            {!bookingOpen ? (
              <>
                <h3 className="font-serif text-2xl text-areia-100">
                  {dict.retreats.comingSoonTitle}
                </h3>
                <p className="mt-3 text-areia-200/70">{dict.retreats.comingSoonBody}</p>
              </>
            ) : null}
          </div>

          <a
            href={bookingOpen ? '#contato' : '#avisos'}
            className="btn shrink-0 bg-areia-100 text-mata-900 hover:bg-areia-200"
          >
            {bookingOpen ? dict.retreats.cta : dict.retreats.waitlistCta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
