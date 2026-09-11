'use client';

import { useState } from 'react';
import Reveal from './Reveal';

export default function NewsletterForm({ locale, dict }) {
  const [status, setStatus] = useState('idle');

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'loading') return;

    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    setStatus('loading');

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, locale }),
      });

      if (!response.ok) throw new Error('request failed');

      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="avisos" className="bg-mata-950 py-section">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-20">
          <div>
            <Reveal as="p" className="eyebrow text-agua-200">
              {dict.newsletter.eyebrow}
            </Reveal>
            <Reveal as="h2" delay={80} className="mt-5 max-w-measure text-display-sm text-areia-100">
              {dict.newsletter.title}
            </Reveal>
            <Reveal as="p" delay={160} className="mt-6 max-w-prose text-pretty text-areia-200/70">
              {dict.newsletter.body}
            </Reveal>
          </div>

          <Reveal delay={220} className="lg:pt-4">
            <form onSubmit={onSubmit} noValidate={false}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="nl-name" className="field-label text-areia-200/60">
                    {dict.newsletter.nameLabel}
                  </label>
                  <input
                    id="nl-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder={dict.newsletter.namePlaceholder}
                    className="field border-areia-100/20 bg-mata-900/60 text-areia-100 placeholder:text-areia-200/35 hover:border-areia-100/35 focus:border-agua-400 focus:ring-agua-400"
                  />
                </div>

                <div>
                  <label htmlFor="nl-email" className="field-label text-areia-200/60">
                    {dict.newsletter.emailLabel}
                  </label>
                  <input
                    id="nl-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={dict.newsletter.emailPlaceholder}
                    className="field border-areia-100/20 bg-mata-900/60 text-areia-100 placeholder:text-areia-200/35 hover:border-areia-100/35 focus:border-agua-400 focus:ring-agua-400"
                  />
                </div>
              </div>

              {/* Campo isca para robo de formulario */}
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="pointer-events-none absolute h-0 w-0 opacity-0"
              />

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn mt-6 w-full bg-areia-100 text-mata-900 hover:bg-areia-200 sm:w-auto"
              >
                {status === 'loading' ? dict.newsletter.submitting : dict.newsletter.submit}
              </button>

              <p
                aria-live="polite"
                className={`mt-4 text-sm ${
                  status === 'error' ? 'text-madeira-300' : 'text-agua-200'
                }`}
              >
                {status === 'success' ? dict.newsletter.success : ''}
                {status === 'error' ? dict.newsletter.error : ''}
              </p>

              <p className="mt-2 text-xs text-areia-200/40">{dict.newsletter.consent}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
