'use client';

import { useState } from 'react';
import ServiceFlyer, { hasFlyer } from './ServiceFlyer';
import ServiceModal from './ServiceModal';

function ServiceCard({ service, locale, t, therapistId, onOpen }) {
  const actions = (
    <>
      <button type="button" className="btn-primary" onClick={() => onOpen(service.id)}>
        {t.openService}
      </button>
      <a href="#agendar" data-therapist={therapistId} className="btn-ghost">
        {t.bookThis}
      </a>
    </>
  );

  if (hasFlyer(service.id)) {
    return (
      <div role="tabpanel" className="mt-8 overflow-hidden">
        <ServiceFlyer service={service} locale={locale}>
          {actions}
        </ServiceFlyer>
      </div>
    );
  }

  return (
    <div role="tabpanel" className="mt-8 bg-areia-50 px-6 py-8 sm:px-10 sm:py-10">
      <p className="eyebrow text-madeira-500">{service.subtitle[locale]}</p>
      <h3 className="mt-3 font-serif text-3xl font-light text-mata-900 sm:text-4xl">{service.name[locale]}</h3>
      <p className="mt-4 max-w-prose font-serif text-xl text-mata-800">{service.hook[locale]}</p>
      <p className="mt-6 max-w-prose text-base leading-relaxed text-pretty text-pedra-700 sm:text-lg">
        {service.body[locale][0]}
      </p>
      <p className="mt-6 inline-flex rounded-full border border-mata-900/15 bg-areia-100/70 px-4 py-1.5 text-sm text-mata-800">
        {service.pressure[locale]}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">{actions}</div>
    </div>
  );
}

export default function TherapistOfferings({ locale, dict, therapist }) {
  const t = dict.therapists;
  const services = therapist.services || [];
  const [tabId, setTabId] = useState(services[0]?.id || null);
  const [openId, setOpenId] = useState(null);
  const active = services.find((service) => service.id === tabId) || services[0] || null;
  const selected = services.find((service) => service.id === openId) || null;

  if (!services.length) return null;

  const book = () => {
    setOpenId(null);
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section border-t border-mata-900/10 bg-areia-100/40">
      <div className="container-site">
        <p className="eyebrow text-madeira-500">{t.methodEyebrow}</p>
        <h2 className="mt-3 max-w-measure font-serif text-display-sm text-mata-900">{t.methodTitle}</h2>
        <p className="mt-4 max-w-prose text-base text-pretty text-pedra-700">{t.methodIntro}</p>

        <div className="mt-8 flex flex-wrap gap-1 border-b border-mata-900/10" role="tablist" aria-label={t.methodTitle}>
          {services.map((service) => {
            const selectedTab = service.id === active.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={selectedTab}
                onClick={() => setTabId(service.id)}
                className={`-mb-px border-b-2 px-4 py-3 text-sm transition-colors ${
                  selectedTab
                    ? 'border-mata-700 font-medium text-mata-900'
                    : 'border-transparent text-pedra-700 hover:text-mata-900'
                }`}
              >
                {service.name[locale]}
              </button>
            );
          })}
        </div>

        {active ? (
          <ServiceCard
            service={active}
            locale={locale}
            t={t}
            therapistId={therapist.id}
            onOpen={setOpenId}
          />
        ) : null}
      </div>

      <ServiceModal
        open={Boolean(selected)}
        service={selected}
        locale={locale}
        labels={{ close: t.closeModal, closeOverlay: t.closeOverlay, bookService: t.bookService }}
        onClose={() => setOpenId(null)}
        onBook={book}
      />
    </section>
  );
}
