'use client';

import { useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig, whatsappUrl } from '@/content/site.config';

export default function Contact({ locale, dict, showHeading = true }) {
  const form = dict.contact.form;
  const [status, setStatus] = useState('idle');
  const [interest, setInterest] = useState(form.interestOptions[0]);

  // Datas e numero de pessoas so aparecem quando fazem sentido, para que a
  // triagem nao pareca interrogatorio na primeira tela do formulario.
  const stayOptions = form.interestOptions.slice(3);
  const needsStayFields = stayOptions.includes(interest);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'loading') return;

    const element = event.currentTarget;
    const payload = Object.fromEntries(new FormData(element).entries());
    setStatus('loading');

    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, locale }),
      });

      if (!response.ok) throw new Error('request failed');

      setStatus('success');
      element.reset();
      setInterest(form.interestOptions[0]);
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contato" className="section bg-areia-50">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div>
            {showHeading ? (
              <SectionHeading
                eyebrow={dict.contact.eyebrow}
                title={dict.contact.title}
                intro={dict.contact.body}
              />
            ) : null}

            <Reveal delay={240} className={showHeading ? 'mt-10' : 'lg:pt-4'}>
              <a
                href={whatsappUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost"
              >
                {dict.contact.whatsappCta}
              </a>
            </Reveal>

            <Reveal delay={320} className="mt-12">
              <h3 className="eyebrow text-madeira-500">{dict.contact.infoTitle}</h3>
              <dl className="mt-5">
                {dict.contact.info.map((row) => (
                  <div key={row.label} className="border-t border-mata-900/10 py-4">
                    <dt className="text-xs uppercase tracking-[0.14em] text-pedra-500">
                      {row.label}
                    </dt>
                    <dd className="mt-1 text-mata-900">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 max-w-prose text-xs text-pedra-500">{dict.contact.addressNote}</p>
            </Reveal>

            {siteConfig.phases.googleMaps ? (
              <Reveal delay={380} className="mt-8 overflow-hidden rounded-2xl">
                {/* O mapa entra quando o endereco for confirmado e a ficha do Google criada. */}
                <div className="aspect-[4/3] w-full bg-mata-900/5" />
              </Reveal>
            ) : null}
          </div>

          <Reveal delay={160} className="lg:pt-4">
            <form
              onSubmit={onSubmit}
              className="rounded-2xl border border-mata-900/12 bg-areia-100/40 p-7 sm:p-9"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="ct-name" className="field-label">
                    {form.name}
                  </label>
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={form.namePlaceholder}
                    className="field"
                  />
                </div>

                <div>
                  <label htmlFor="ct-email" className="field-label">
                    {form.email}
                  </label>
                  <input
                    id="ct-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={form.emailPlaceholder}
                    className="field"
                  />
                </div>

                <div>
                  <label htmlFor="ct-phone" className="field-label">
                    {form.phone}
                  </label>
                  <input
                    id="ct-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder={form.phonePlaceholder}
                    className="field"
                  />
                </div>

                <div>
                  <label htmlFor="ct-interest" className="field-label">
                    {form.interest}
                  </label>
                  <select
                    id="ct-interest"
                    name="interest"
                    value={interest}
                    onChange={(event) => setInterest(event.target.value)}
                    className="field"
                  >
                    {form.interestOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {needsStayFields ? (
                  <>
                    <div>
                      <label htmlFor="ct-people" className="field-label">
                        {form.people}
                      </label>
                      <input
                        id="ct-people"
                        name="people"
                        type="number"
                        min="1"
                        max="12"
                        placeholder={form.peoplePlaceholder}
                        className="field"
                      />
                    </div>

                    <div>
                      <label htmlFor="ct-dates" className="field-label">
                        {form.dates}
                      </label>
                      <input
                        id="ct-dates"
                        name="dates"
                        type="text"
                        placeholder={form.datesPlaceholder}
                        className="field"
                      />
                    </div>
                  </>
                ) : null}

                <div className="sm:col-span-2">
                  <label htmlFor="ct-source" className="field-label">
                    {form.source}
                  </label>
                  <select id="ct-source" name="source" className="field" defaultValue="">
                    <option value="" disabled>
                      —
                    </option>
                    {form.sourceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="ct-message" className="field-label">
                    {form.message}
                  </label>
                  <textarea
                    id="ct-message"
                    name="message"
                    rows={5}
                    placeholder={form.messagePlaceholder}
                    className="field resize-none"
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
                className="btn-primary mt-7 w-full sm:w-auto"
              >
                {status === 'loading' ? form.submitting : form.submit}
              </button>

              <p
                aria-live="polite"
                className={`mt-4 text-sm ${status === 'error' ? 'text-madeira-700' : 'text-mata-700'}`}
              >
                {status === 'success' ? form.success : ''}
                {status === 'error' ? form.error : ''}
              </p>

              <p className="mt-2 text-xs text-pedra-500">{form.privacy}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
