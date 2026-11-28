'use client';

import { useEffect } from 'react';
import ServiceFlyer, { hasFlyer } from './ServiceFlyer';

export default function ServiceModal({ open, service, locale, labels, onClose, onBook }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open || !service) return null;

  const paragraphs = service.body[locale];
  const lead = paragraphs[0];
  const rest = paragraphs.slice(1);
  const flyer = hasFlyer(service.id);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-mata-950/45" aria-label={labels.closeOverlay} onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-modal-title"
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl shadow-2xl sm:rounded-3xl ${
          flyer ? 'max-w-2xl bg-[#FBF6EC]' : 'max-w-xl bg-areia-50'
        }`}
      >
        {flyer ? (
          <>
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 rounded-full bg-black/35 px-3 py-2 text-sm text-white backdrop-blur-sm hover:bg-black/50"
              aria-label={labels.close}
            >
              ✕
            </button>
            <div className="overflow-y-auto">
              <ServiceFlyer service={service} locale={locale} full titleId="service-modal-title">
                <button type="button" className="btn-ghost" onClick={onClose}>
                  {labels.close}
                </button>
                <button type="button" className="btn-primary" onClick={onBook}>
                  {labels.bookService}
                </button>
              </ServiceFlyer>
            </div>
          </>
        ) : (
          <>
            <header className="flex items-start justify-between gap-4 border-b border-mata-900/10 px-6 py-5">
              <div>
                <p className="eyebrow text-madeira-500">{service.subtitle[locale]}</p>
                <h2 id="service-modal-title" className="mt-2 font-serif text-3xl font-light text-mata-900">
                  {service.name[locale]}
                </h2>
              </div>
              <button type="button" onClick={onClose} className="btn-ghost px-3 py-2 text-sm" aria-label={labels.close}>
                ✕
              </button>
            </header>

            <div className="space-y-8 overflow-y-auto px-6 py-6">
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-mata-800">{service.hook[locale]}</h3>
                <p className="text-base leading-relaxed text-pretty text-pedra-700">{lead}</p>
              </div>
              <div className="space-y-4">
                <h3 className="font-serif text-xl text-mata-800">{service.pressure[locale]}</h3>
                {rest.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-pretty text-pedra-700">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <footer className="flex flex-wrap gap-3 border-t border-mata-900/10 bg-white px-6 py-4">
              <button type="button" className="btn-ghost" onClick={onClose}>
                {labels.close}
              </button>
              <button type="button" className="btn-primary" onClick={onBook}>
                {labels.bookService}
              </button>
            </footer>
          </>
        )}
      </div>
    </div>
  );
}
