import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig } from '@/content/site.config';

export default function Plans({ dict }) {
  return (
    <section id="planos" className="section bg-areia-100">
      <div className="container-site">
        <SectionHeading
          eyebrow={dict.plans.eyebrow}
          title={dict.plans.title}
          intro={dict.plans.intro}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {dict.plans.cards.map((card, index) => (
            <Reveal
              key={card.name}
              delay={index * 150}
              className={`flex flex-col rounded-2xl p-8 sm:p-10 ${
                card.highlight
                  ? 'bg-mata-900 text-areia-100'
                  : 'border border-mata-900/12 bg-areia-50'
              }`}
            >
              <h3
                className={`font-serif text-xl ${card.highlight ? 'text-areia-100' : 'text-mata-900'}`}
              >
                {card.name}
              </h3>

              <p className="mt-6 flex items-baseline gap-2">
                <span
                  className={`font-serif text-4xl ${
                    card.highlight ? 'text-areia-100' : 'text-mata-800'
                  }`}
                >
                  {card.price}
                </span>
                <span
                  className={`text-sm ${card.highlight ? 'text-areia-200/60' : 'text-pedra-700'}`}
                >
                  {card.period}
                </span>
              </p>

              <ul className="mt-8 flex-1 space-y-3">
                {card.includes.map((item) => (
                  <li key={item} className="flex gap-3 text-sm">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                        card.highlight ? 'bg-agua-200' : 'bg-madeira-500'
                      }`}
                    />
                    <span className={card.highlight ? 'text-areia-200/80' : 'text-pedra-700'}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className={`mt-10 ${card.highlight ? 'btn-light' : 'btn-ghost'}`}
              >
                {dict.plans.cta}
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Reveal delay={120} className="rounded-2xl border border-mata-900/12 bg-areia-50 p-8">
            <h3 className="font-serif text-xl text-mata-900">{dict.plans.trialTitle}</h3>
            <p className="mt-3 text-pretty text-pedra-700">{dict.plans.trialBody}</p>
          </Reveal>

          <Reveal delay={220} className="rounded-2xl border border-mata-900/12 bg-areia-50 p-8">
            <h3 className="font-serif text-xl text-mata-900">{dict.plans.lockedTitle}</h3>
            <p className="mt-3 text-pretty text-pedra-700">{dict.plans.lockedBody}</p>
          </Reveal>
        </div>

        {!siteConfig.phases.recurringPayment ? (
          <Reveal
            as="p"
            delay={260}
            className="mt-8 text-xs uppercase tracking-[0.16em] text-pedra-500"
          >
            {dict.plans.paymentNote}
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
