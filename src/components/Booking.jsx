'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig } from '@/content/site.config';
import { computeSlots } from '../../shared/booking';

const isDev = process.env.NODE_ENV === 'development';

const tomorrowIso = () => {
  const date = new Date(Date.now() + 24 * 60 * 60 * 1000);
  return date.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });
};

export default function Booking({ locale, dict, therapists, initialTherapist, showHeading = true }) {
  const t = dict.booking;
  const intlLocale = locale === 'en' ? 'en-GB' : 'pt-BR';

  const [therapistId, setTherapistId] = useState(initialTherapist || therapists[0].id);
  const [mode, setMode] = useState('slots');
  const [slots, setSlots] = useState({ status: 'loading', items: [], configured: true, demo: false });
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);

  const therapist = therapists.find((item) => item.id === therapistId) || therapists[0];
  const depositUrl = therapist.depositUrl || siteConfig.booking.depositUrl;

  const formatDay = (iso) =>
    new Intl.DateTimeFormat(intlLocale, {
      timeZone: 'America/Sao_Paulo',
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(new Date(iso));

  const formatTime = (iso) =>
    new Intl.DateTimeFormat(intlLocale, {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));

  const loadSlots = useCallback(async (id) => {
    setSlots({ status: 'loading', items: [], configured: true, demo: false });
    setSelected(null);

    try {
      const response = await fetch(`/api/horarios?terapeuta=${id}`, { cache: 'no-store' });
      if (!response.ok || !response.headers.get('content-type')?.includes('json')) {
        throw new Error('slots unavailable');
      }
      const data = await response.json();
      setSlots({ status: 'ready', items: data.slots || [], configured: data.configured, demo: false });
      if (!data.configured) setMode('request');
    } catch {
      // `next dev` nao roda o Worker; horarios simulados so para visualizar o fluxo.
      if (isDev) {
        setSlots({ status: 'ready', items: computeSlots({}), configured: true, demo: true });
      } else {
        setSlots({ status: 'ready', items: [], configured: false, demo: false });
        setMode('request');
      }
    }
  }, []);

  // Links como /agendar/?terapeuta=renato ja chegam com o terapeuta escolhido.
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get('terapeuta');
    if (fromUrl && therapists.some((item) => item.id === fromUrl)) setTherapistId(fromUrl);
  }, []);

  useEffect(() => {
    loadSlots(therapistId);
  }, [therapistId, loadSlots]);

  // Os botoes "Agendar com ..." da secao de terapeutas ja escolhem o terapeuta.
  useEffect(() => {
    const onClick = (event) => {
      const link = event.target.closest?.('a[data-therapist]');
      if (!link) return;
      setTherapistId(link.dataset.therapist);
      setResult(null);
      setStatus('idle');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const onSubmit = async (event) => {
    event.preventDefault();
    if (status === 'loading') return;
    if (mode === 'slots' && !selected) {
      setStatus('need-slot');
      return;
    }

    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form).entries());
    const payload = {
      ...fields,
      type: mode === 'slots' ? 'slot' : 'request',
      start: mode === 'slots' ? selected.start : undefined,
      therapist: therapist.id,
      therapistName: therapist.name,
      locale,
    };

    setStatus('loading');

    try {
      const response = await fetch('/api/agendamento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.status === 409) {
        setStatus('taken');
        loadSlots(therapist.id);
        return;
      }
      if (!response.ok && !(isDev && response.status === 404)) throw new Error('request failed');

      setResult({
        type: payload.type,
        when:
          payload.type === 'slot'
            ? `${formatDay(selected.start)}, ${formatTime(selected.start)}`
            : `${fields.date} — ${fields.period || ''}`,
      });
      setStatus('idle');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  const reset = () => {
    setResult(null);
    setStatus('idle');
    loadSlots(therapist.id);
    setMode('slots');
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
              <p className="mt-4 text-sm text-pedra-500">
                {t.cancellation}{' '}
                <Link
                  href={`/${locale}/cancelamento-e-reembolso`}
                  className="underline decoration-mata-900/20 underline-offset-4 hover:text-mata-900"
                >
                  {t.cancellationLink}
                </Link>
              </p>
            </Reveal>

            <Reveal delay={300} className="mt-10 rounded-2xl bg-mata-900 p-7 sm:p-8">
              <h3 className="font-serif text-2xl text-areia-100">{t.planTitle}</h3>
              <p className="mt-3 text-pretty text-areia-200/75">{t.planBody}</p>
            </Reveal>
          </div>

          <Reveal delay={160} className="lg:pt-4">
            <div className="rounded-2xl border border-mata-900/12 bg-areia-100/40 p-7 sm:p-9">
              {result ? (
                <div aria-live="polite">
                  <h3 className="font-serif text-3xl text-mata-900">
                    {result.type === 'slot' ? t.successSlotTitle : t.successRequestTitle}
                  </h3>
                  {result.type === 'slot' ? (
                    <>
                      <p className="mt-4 text-pretty text-pedra-700">
                        {t.successSlotBody
                          .replace('{therapist}', therapist.name)
                          .replace('{when}', result.when)}
                      </p>
                      <p className="mt-4 text-sm text-pedra-700">{t.depositNote}</p>
                      {depositUrl ? (
                        <a
                          href={depositUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-primary mt-7"
                        >
                          {t.payDeposit}
                        </a>
                      ) : (
                        <p className="mt-6 rounded-xl bg-areia-50 p-4 text-sm text-mata-800">
                          {t.depositPending}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="mt-4 text-pretty text-pedra-700">{t.successRequestBody}</p>
                  )}
                  <button type="button" onClick={reset} className="btn-ghost mt-8">
                    {t.newBooking}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit}>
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

                  {mode === 'slots' ? (
                    <fieldset className="mt-7">
                      <legend className="field-label">{t.slotsLabel}</legend>

                      {slots.status === 'loading' ? (
                        <p className="py-4 text-sm text-pedra-500">{t.loading}</p>
                      ) : slots.items.length ? (
                        <div className="grid gap-3">
                          {slots.items.map((slot) => {
                            const isSelected = selected?.start === slot.start;
                            return (
                              <button
                                key={slot.start}
                                type="button"
                                onClick={() => {
                                  setSelected(slot);
                                  setStatus('idle');
                                }}
                                aria-pressed={isSelected}
                                className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition-all duration-300 ${
                                  isSelected
                                    ? 'border-mata-800 bg-mata-800 text-areia-100'
                                    : 'border-mata-900/15 bg-areia-50 text-mata-900 hover:border-mata-900/40'
                                }`}
                              >
                                <span className="first-letter:uppercase">{formatDay(slot.start)}</span>
                                <span className="font-serif text-2xl">{formatTime(slot.start)}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <p className="py-4 text-sm text-pedra-700">{t.noSlots}</p>
                      )}

                      {slots.demo ? <p className="mt-3 text-xs text-madeira-500">{t.demoNote}</p> : null}

                      <button
                        type="button"
                        onClick={() => {
                          setMode('request');
                          setStatus('idle');
                        }}
                        className="mt-5 text-sm font-medium text-mata-700 underline decoration-mata-900/20 underline-offset-4 hover:text-mata-900"
                      >
                        {t.otherTime}
                      </button>
                    </fieldset>
                  ) : (
                    <div className="mt-7">
                      <h3 className="font-serif text-2xl text-mata-900">{t.requestTitle}</h3>
                      <p className="mt-2 text-sm text-pretty text-pedra-700">
                        {slots.configured ? t.requestBody : t.notConfigured}
                      </p>

                      <div className="mt-5 grid gap-5 sm:grid-cols-2">
                        <div>
                          <label htmlFor="bk-date" className="field-label">
                            {t.date}
                          </label>
                          <input
                            id="bk-date"
                            name="date"
                            type="date"
                            required
                            min={tomorrowIso()}
                            className="field"
                          />
                        </div>
                        <div>
                          <label htmlFor="bk-period" className="field-label">
                            {t.period}
                          </label>
                          <input
                            id="bk-period"
                            name="period"
                            type="text"
                            required
                            placeholder={t.periodPlaceholder}
                            className="field"
                          />
                        </div>
                      </div>

                      {slots.configured ? (
                        <button
                          type="button"
                          onClick={() => {
                            setMode('slots');
                            setStatus('idle');
                          }}
                          className="mt-4 text-sm font-medium text-mata-700 underline decoration-mata-900/20 underline-offset-4 hover:text-mata-900"
                        >
                          {t.backToSlots}
                        </button>
                      ) : null}
                    </div>
                  )}

                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="field-label">
                        {t.name}
                      </label>
                      <input id="bk-name" name="name" type="text" required autoComplete="name" className="field" />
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
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-email" className="field-label">
                        {t.email}
                      </label>
                      <input
                        id="bk-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        className="field"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="bk-message" className="field-label">
                        {t.message}
                      </label>
                      <textarea
                        id="bk-message"
                        name="message"
                        rows={3}
                        placeholder={t.messagePlaceholder}
                        className="field resize-none"
                      />
                    </div>
                  </div>

                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="pointer-events-none absolute h-0 w-0 opacity-0"
                  />

                  <button type="submit" disabled={status === 'loading'} className="btn-primary mt-7 w-full sm:w-auto">
                    {status === 'loading' ? t.submitting : mode === 'slots' ? t.submitSlot : t.submitRequest}
                  </button>

                  <p
                    aria-live="polite"
                    className={`mt-4 text-sm ${status === 'idle' ? '' : 'text-madeira-700'}`}
                  >
                    {status === 'need-slot' ? t.selectSlot : ''}
                    {status === 'taken' ? t.taken : ''}
                    {status === 'error' ? t.error : ''}
                  </p>
                  <p className="mt-2 text-xs text-pedra-500">{t.privacy}</p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
