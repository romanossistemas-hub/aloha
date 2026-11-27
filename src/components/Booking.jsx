'use client';

import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig } from '@/content/site.config';

const leadMessage = (locale, { name, phone, therapistName }) => {
  if (locale === 'en') {
    const base = 'I came from the website and want to learn more.';
    const who = therapistName ? ` I’d like to talk about sessions with ${therapistName}.` : '';
    return `${base}${who} My name is ${name}. Phone: ${phone}.`;
  }
  const base = 'Vim do website, quero conhecer mais.';
  const who = therapistName ? ` Quero saber mais sobre as sessões com ${therapistName}.` : '';
  return `${base}${who} Meu nome é ${name}. Telefone: ${phone}.`;
};

export default function Booking({ locale, dict, therapists, initialTherapist, showHeading = true }) {
  const t = dict.booking;
  const [therapistId, setTherapistId] = useState(initialTherapist || therapists[0]?.id || '');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const therapist = therapists.find((item) => item.id === therapistId) || therapists[0];

  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('terapeuta');
    if (fromUrl && therapists.some((item) => item.id === fromUrl)) setTherapistId(fromUrl);
  }, [therapists]);

  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[data-therapist]');
      if (!link) return;
      setTherapistId(link.dataset.therapist);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const onSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    if (!trimmedName || !trimmedPhone) return;

    const text = encodeURIComponent(
      leadMessage(locale, {
        name: trimmedName,
        phone: trimmedPhone,
        therapistName: therapist?.name,
      })
    );
    window.open(`https://wa.me/${siteConfig.contact.whatsappNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="agendar" className="section bg-areia-50">
      <div className="container-site">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div>
            {showHeading ? <SectionHeading eyebrow={t.eyebrow} title={t.title} intro={t.intro} /> : null}

            <Reveal delay={220} className={showHeading ? 'mt-12' : 'lg:pt-4'}>
              <h3 className="eyebrow text-madeira-500">{t.howTitle}</h3>
              <ol className="mt-5">
                {t.steps.map((step, index) => (
                  <li key={step} className="flex gap-5 border-t border-mata-900/10 py-4">
                    <span className="font-serif text-xl text-madeira-500">{index + 1}</span>
                    <span className="text-pretty text-pedra-700">{step}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={300} className="mt-10 rounded-2xl bg-mata-900 p-7 sm:p-8">
              <h3 className="font-serif text-2xl text-areia-100">{t.planTitle}</h3>
              <p className="mt-3 text-pretty text-areia-200/75">{t.planBody}</p>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:pt-4">
            <form onSubmit={onSubmit} className="rounded-2xl border border-mata-900/12 bg-areia-100/40 p-7 sm:p-9">
              {therapists.length > 1 ? (
                <fieldset>
                  <legend className="field-label">{t.therapistLabel}</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {therapists.map((item) => (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors duration-300 ${
                          item.id === therapistId
                            ? 'border-mata-700 bg-areia-50 text-mata-900'
                            : 'border-mata-900/15 text-pedra-700 hover:border-mata-900/30'
                        }`}
                      >
                        <input
                          type="radio"
                          name="therapistChoice"
                          value={item.id}
                          checked={item.id === therapistId}
                          onChange={() => setTherapistId(item.id)}
                          className="accent-mata-700"
                        />
                        {item.name}
                      </label>
                    ))}
                  </div>
                </fieldset>
              ) : null}

              <div className={`grid gap-5 ${therapists.length > 1 ? 'mt-7' : ''}`}>
                <div>
                  <label htmlFor="bk-name" className="field-label">
                    {t.name}
                  </label>
                  <input
                    id="bk-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    className="field"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="bk-phone" className="field-label">
                    {t.phone}
                  </label>
                  <input
                    id="bk-phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder={t.phonePlaceholder}
                    className="field"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                  />
                </div>
              </div>

              <button type="submit" className="btn-primary mt-7 w-full sm:w-auto">
                {t.submitContact}
              </button>
              <p className="mt-3 text-xs text-pedra-500">{t.privacy}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
