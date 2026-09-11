import Reveal from './Reveal';

/**
 * Diferencial que nenhum concorrente de retiro tem: proximidade.
 * Por isso a comparacao aparece em numero, e nao em adjetivo.
 */
export default function Convenience({ dict }) {
  return (
    <section className="bg-madeira-700/10 py-section">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal as="h2" className="max-w-measure text-display-sm text-mata-900">
              {dict.convenience.title}
            </Reveal>
            <Reveal
              as="p"
              delay={140}
              className="mt-6 max-w-prose text-lg leading-relaxed text-pretty text-pedra-700"
            >
              {dict.convenience.body}
            </Reveal>
          </div>

          <dl className="self-center">
            {dict.convenience.comparison.map((row, index) => (
              <Reveal
                key={row.label}
                delay={index * 130}
                className="flex items-baseline justify-between gap-6 border-b border-mata-900/10 py-5"
              >
                <dt className="text-sm text-pedra-700">{row.label}</dt>
                <dd className="text-right font-serif text-xl text-mata-800">{row.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
