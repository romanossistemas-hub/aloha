import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experiences({ dict }) {
  return (
    <section id="experiencias" className="section bg-areia-50">
      <div className="container-site">
        <SectionHeading
          eyebrow={dict.experiences.eyebrow}
          title={dict.experiences.title}
          intro={dict.experiences.intro}
        />

        <div className="mt-16 grid gap-x-12 gap-y-px sm:grid-cols-2">
          {dict.experiences.items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 90}
              className="group border-t border-mata-900/10 py-8"
            >
              <div className="flex items-baseline justify-between gap-6">
                <h3 className="text-2xl text-mata-900">{item.title}</h3>
                <span className="whitespace-nowrap text-xs uppercase tracking-[0.14em] text-madeira-500">
                  {item.meta}
                </span>
              </div>
              <p className="mt-3 max-w-prose text-pretty text-pedra-700">{item.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal
          delay={200}
          className="mt-14 flex flex-col gap-6 border-t border-mata-900/10 pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-prose text-sm text-pedra-700">{dict.experiences.priceNote}</p>
          <a href="#contato" className="btn-primary shrink-0">
            {dict.experiences.cta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
