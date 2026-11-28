import FadeLetters from './FadeLetters';

/**
 * Topo escuro das paginas internas. Mantem o cabecalho transparente com
 * texto claro, igual ao da pagina inicial.
 */
export default function PageHero({ eyebrow, title, intro, children }) {
  return (
    <section className="grain relative overflow-hidden pb-16 pt-40 sm:pb-20 sm:pt-48">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-mata-950 via-mata-900 to-mata-800" />
        <div className="absolute -right-24 top-6 h-[28rem] w-[28rem] rounded-full bg-madeira-300/10 blur-[110px]" />
        <div className="absolute -left-32 bottom-0 h-[22rem] w-[22rem] rounded-full bg-agua-600/10 blur-[100px]" />
      </div>

      <div className="container-site relative">
        {eyebrow ? (
          <p className="eyebrow animate-fade-rise text-agua-200/80" style={{ animationDelay: '80ms' }}>
            {eyebrow}
          </p>
        ) : null}
        <FadeLetters
          as="h1"
          text={title}
          delay={160}
          className="mt-6 max-w-4xl text-display-sm text-areia-100 lg:text-display-md"
        />
        {intro ? (
          <p
            className="mt-6 max-w-prose animate-fade-rise text-lg leading-relaxed text-pretty text-areia-200/75"
            style={{ animationDelay: '420ms' }}
          >
            {intro}
          </p>
        ) : null}
        {children ? (
          <div className="animate-fade-rise" style={{ animationDelay: '560ms' }}>
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
