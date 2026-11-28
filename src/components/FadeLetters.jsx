'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

/** Intervalo entre cada letra, em milissegundos. */
export const LETTER_STEP = 70;

/**
 * Mesmo efeito de "Respire" na home: as letras sobem devagar, em sequência.
 * Começa no cliente para repetir ao abrir Terapeutas, Sobre e Contato.
 */
export default function FadeLetters({
  text,
  delay = 0,
  step = LETTER_STEP,
  duration = 2.2,
  className = '',
  as: Tag = 'span',
}) {
  const pathname = usePathname();
  const value = text == null ? '' : String(text);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [pathname, value]);

  const words = value.split(/(\s+)/);
  let index = 0;

  return (
    <Tag className={className} aria-label={value}>
      {words.map((chunk, wordIndex) => {
        if (/^\s+$/.test(chunk)) {
          return <span key={`s-${wordIndex}`}>{chunk}</span>;
        }

        return (
          <span key={`w-${wordIndex}`} className="inline-block whitespace-nowrap">
            {[...chunk].map((char, charIndex) => {
              const charDelay = delay + index * step;
              index += 1;
              return (
                <span
                  key={`${charIndex}-${char}`}
                  aria-hidden="true"
                  className={`inline-block ${ready ? 'animate-fade-rise' : 'opacity-0'}`}
                  style={
                    ready
                      ? { animationDelay: `${charDelay}ms`, animationDuration: `${duration}s` }
                      : undefined
                  }
                >
                  {char}
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}
