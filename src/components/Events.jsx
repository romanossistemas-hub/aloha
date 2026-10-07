import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Events({ dict, showHeading = true }) {
  return (
    <section id="cursos" className="section bg-areia-50">
      <div className="container-site">
        {showHeading ? (
          <SectionHeading
            eyebrow={dict.events.eyebrow}
            title={dict.events.title}
            intro={dict.events.intro}
          />
        ) : null}

        <div className={`grid gap-6 md:grid-cols-3 ${showHeading ? 'mt-16' : ''}`}>
          {dict.events.cards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 130}
              className="rounded-2xl border border-mata-900/12 bg-areia-100/50 p-8"
            >
              <h3 className="font-serif text-xl text-mata-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-pretty text-pedra-700">{card.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={220}
          className="mt-10 flex flex-col gap-6 rounded-2xl bg-mata-900 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10"
        >
          <div className="max-w-prose">
            <h3 className="font-serif text-2xl text-areia-100">{dict.events.emptyTitle}</h3>
            <p className="mt-2 text-areia-200/70">{dict.events.emptyBody}</p>
          </div>
          <a href="#avisos" className="btn-light shrink-0">
            {dict.events.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
