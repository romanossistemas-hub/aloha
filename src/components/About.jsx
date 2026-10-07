import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About({ dict, showHeading = true }) {
  return (
    <section id="sobre" className="section bg-areia-100">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            {showHeading ? <SectionHeading eyebrow={dict.about.eyebrow} title={dict.about.title} /> : null}

            <div className={`space-y-6 ${showHeading ? 'mt-8' : ''}`}>
              {dict.about.body.map((paragraph, index) => (
                <Reveal
                  key={paragraph.slice(0, 24)}
                  as="p"
                  delay={index * 130}
                  className="max-w-prose text-lg leading-relaxed text-pretty text-pedra-700"
                >
                  {paragraph}
                </Reveal>
              ))}
            </div>

            <Reveal
              as="blockquote"
              delay={420}
              className="mt-12 border-l border-madeira-300 pl-6 font-serif text-2xl font-light italic text-mata-800"
            >
              {dict.about.quote}
            </Reveal>
          </div>

          <div className="self-start lg:pt-4">
            <Reveal as="h3" className="eyebrow text-madeira-500">
              {dict.about.statsTitle}
            </Reveal>
            <dl className="mt-6">
              {dict.about.stats.map((stat, index) => (
                <Reveal
                  key={stat.value}
                  delay={index * 140}
                  className="border-t border-mata-900/10 py-6"
                >
                  <dt className="font-serif text-3xl text-mata-800">{stat.value}</dt>
                  <dd className="mt-1 text-sm text-pedra-700">{stat.label}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
