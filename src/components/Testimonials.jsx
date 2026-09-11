import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Testimonials({ dict }) {
  return (
    <section id="depoimentos" className="section bg-areia-50">
      <div className="container-site">
        <SectionHeading eyebrow={dict.testimonials.eyebrow} title={dict.testimonials.title} />

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {dict.testimonials.items.map((item, index) => (
            <Reveal
              key={item.quote.slice(0, 24)}
              as="figure"
              delay={index * 140}
              className="flex flex-col border-t border-mata-900/15 pt-7"
            >
              <blockquote className="flex-1 font-serif text-xl font-light leading-snug text-pretty text-mata-800">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 text-sm text-pedra-700">
                {item.author}
                <span className="mt-0.5 block text-xs uppercase tracking-[0.14em] text-pedra-500">
                  {item.detail}
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>

        <Reveal as="p" delay={300} className="mt-12 text-xs text-pedra-500">
          {dict.testimonials.note}
        </Reveal>
      </div>
    </section>
  );
}
