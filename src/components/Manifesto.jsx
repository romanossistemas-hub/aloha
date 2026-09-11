import Reveal from './Reveal';

export default function Manifesto({ dict }) {
  return (
    <section className="section bg-areia-50">
      <div className="container-site">
        <div className="max-w-prose">
          {dict.manifesto.lines.map((line, index) => (
            <Reveal
              key={line}
              as="p"
              delay={index * 220}
              className="border-l border-madeira-300/50 py-5 pl-6 font-serif text-2xl font-light leading-snug text-pretty text-mata-800 sm:text-3xl"
            >
              {line}
            </Reveal>
          ))}
        </div>

        <Reveal
          as="p"
          delay={700}
          className="mt-14 max-w-prose text-lg leading-relaxed text-pretty text-pedra-700"
        >
          {dict.manifesto.body}
        </Reveal>
      </div>
    </section>
  );
}
