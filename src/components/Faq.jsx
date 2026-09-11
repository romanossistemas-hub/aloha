import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

/**
 * Acordeao em <details>/<summary>: acessivel e sem JavaScript no cliente.
 */
export default function Faq({ dict }) {
  return (
    <section id="faq" className="section bg-areia-100">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[0.75fr_1fr] lg:gap-20">
          <SectionHeading eyebrow={dict.faq.eyebrow} title={dict.faq.title} />

          <div>
            {dict.faq.items.map((item, index) => (
              <Reveal key={item.q} delay={index * 60}>
                <details className="group border-b border-mata-900/10">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left marker:hidden">
                    <span className="font-serif text-lg text-mata-900">{item.q}</span>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-madeira-500 transition-transform duration-500 ease-calm group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-prose pb-6 pr-10 text-pretty text-pedra-700">{item.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
