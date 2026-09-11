import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, intro, tone = 'dark', align = 'left' }) {
  const isLight = tone === 'light';

  return (
    <header className={`max-w-prose ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow ? (
        <Reveal as="p" className={`eyebrow ${isLight ? 'text-agua-200' : 'text-madeira-500'}`}>
          {eyebrow}
        </Reveal>
      ) : null}

      <Reveal
        as="h2"
        delay={80}
        className={`mt-5 text-display-sm ${isLight ? 'text-areia-100' : 'text-mata-900'}`}
      >
        {title}
      </Reveal>

      {intro ? (
        <Reveal
          as="p"
          delay={160}
          className={`mt-6 text-lg leading-relaxed text-pretty ${
            isLight ? 'text-areia-200/80' : 'text-pedra-700'
          }`}
        >
          {intro}
        </Reveal>
      ) : null}
    </header>
  );
}
