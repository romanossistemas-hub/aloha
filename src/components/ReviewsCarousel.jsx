'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

function Stars({ rating, label }) {
  return (
    <span className="flex gap-1 text-madeira-500" role="img" aria-label={label}>
      {Array.from({ length: 5 }, (_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          className={`h-4 w-4 ${index < Math.round(rating) ? 'fill-current' : 'fill-current opacity-20'}`}
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export default function ReviewsCarousel({ items, rotateMs, labels }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStart = useRef(null);
  const count = items.length;

  const go = useCallback((index) => setActive(((index % count) + count) % count), [count]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(query.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // `active` nas dependencias reinicia a contagem a cada clique manual.
  useEffect(() => {
    if (paused || reducedMotion || count < 2) return undefined;
    const timer = window.setTimeout(() => go(active + 1), rotateMs);
    return () => window.clearTimeout(timer);
  }, [active, paused, reducedMotion, count, rotateMs, go]);

  if (!count) return null;

  const onTouchEnd = (event) => {
    if (touchStart.current === null) return;
    const delta = event.changedTouches[0].clientX - touchStart.current;
    touchStart.current = null;
    if (Math.abs(delta) > 40) go(active + (delta < 0 ? 1 : -1));
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={onTouchEnd}
      className="relative"
    >
      <div className="grid" aria-live={paused ? 'polite' : 'off'}>
        {items.map((item, index) => (
          <figure
            key={`${item.author}-${index}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${count}`}
            aria-hidden={index !== active}
            className={`col-start-1 row-start-1 flex flex-col transition-all duration-700 ease-calm ${
              index === active ? 'opacity-100' : 'pointer-events-none translate-y-2 opacity-0'
            }`}
          >
            <Stars rating={item.rating} label={labels.stars.replace('{n}', item.rating)} />
            <blockquote className="mt-6 max-w-3xl font-serif text-2xl font-light leading-snug text-pretty text-mata-800 sm:text-3xl">
              “{item.text}”
            </blockquote>
            <figcaption className="mt-8 text-sm text-pedra-700">
              {item.author}
              {item.when ? (
                <span className="ml-2 text-xs uppercase tracking-[0.14em] text-pedra-500">· {item.when}</span>
              ) : null}
            </figcaption>
          </figure>
        ))}
      </div>

      {count > 1 ? (
        <div className="mt-10 flex items-center gap-6">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label={labels.previous}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-mata-900/20 text-mata-900 transition-colors duration-300 hover:border-mata-900/50 hover:bg-mata-900/[0.04]"
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label={labels.next}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-mata-900/20 text-mata-900 transition-colors duration-300 hover:border-mata-900/50 hover:bg-mata-900/[0.04]"
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="flex gap-2">
            {items.map((item, index) => (
              <button
                key={`dot-${item.author}-${index}`}
                type="button"
                onClick={() => go(index)}
                aria-label={labels.goTo.replace('{n}', index + 1)}
                aria-current={index === active}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ease-calm ${
                    index === active ? 'w-8 bg-mata-800' : 'w-3 bg-mata-900/20 hover:bg-mata-900/40'
                  }`}
                />
              </button>
            ))}
          </div>

          <span className="ml-auto hidden text-xs text-pedra-500 sm:block">
            {paused ? labels.paused : ''}
          </span>
        </div>
      ) : null}
    </div>
  );
}
