'use client';

import { useState } from 'react';
import { formatBRL } from '@/lib/money';
import ServiceModal from './ServiceModal';

function PlansBlock({ locale, t, block }) {
  if (!block) return null;
  return (
    <div>
      <p className="eyebrow text-madeira-500">{block.eyebrow[locale]}</p>
      <h2 className="mt-3 font-serif text-display-sm text-mata-900">{block.title[locale]}</h2>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-mata-900/15 text-xs uppercase tracking-[0.14em] text-pedra-700">
              <th className="py-3 pr-4 font-medium">{t.planColumn}</th>
              <th className="py-3 pr-4 font-medium">{t.hoursPerMonth}</th>
              <th className="py-3 pr-4 font-medium">{t.monthlyFee}</th>
              <th className="py-3 font-medium">{t.hourlyRate}</th>
            </tr>
          </thead>
          <tbody>
            {block.plans.map((plan) => (
              <tr key={plan.id} className="border-b border-mata-900/10">
                <td className="py-4 pr-4 font-medium text-mata-900">{plan.name[locale]}</td>
                <td className="py-4 pr-4 text-pedra-700">{plan.hours}</td>
                <td className="py-4 pr-4 text-mata-900">{formatBRL(plan.fee)}</td>
                <td className="py-4 text-pedra-700">{formatBRL(plan.hourly)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-6 inline-flex rounded-full border border-madeira-300/50 bg-areia-50 px-4 py-2 text-sm text-mata-900">
        {t.joiningFee}: {formatBRL(block.joiningFee)}
      </p>

      <div className="mt-10">
        <h3 className="eyebrow text-madeira-500">{t.howPlansWork}</h3>
        <ul className="mt-5 max-w-prose space-y-3 text-base text-pretty text-pedra-700">
          {block.howItWorks[locale].map((item) => (
            <li key={item.slice(0, 48)} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-madeira-500" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function TherapistOfferings({ locale, dict, therapist }) {
  const t = dict.therapists;
  const services = therapist.services || [];
  const [tabId, setTabId] = useState(services[0]?.id || null);
  const [openId, setOpenId] = useState(null);
  const rates = therapist.sessionRates;
  const plans = therapist.monthlyPlans;
  const teamRates = therapist.teamSessionRates;
  const teamPlans = therapist.teamMonthlyPlans;
  const active = services.find((service) => service.id === tabId) || services[0] || null;
  const selected = services.find((service) => service.id === openId) || null;

  if (!services.length && !rates && !plans && !teamRates && !teamPlans) return null;

  const book = () => {
    setOpenId(null);
    document.getElementById('agendar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="section border-t border-mata-900/10 bg-areia-100/40">
      <div className="container-site space-y-20">
        {services.length > 0 && active && (
          <div>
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

            <div
              role="tabpanel"
              className="mt-8 rounded-3xl border border-mata-900/10 bg-areia-50 px-6 py-8 sm:px-10 sm:py-10"
            >
              <p className="eyebrow text-madeira-500">{active.subtitle[locale]}</p>
              <h3 className="mt-3 font-serif text-3xl font-light text-mata-900 sm:text-4xl">{active.name[locale]}</h3>
              <p className="mt-4 max-w-prose font-serif text-xl text-mata-800">{active.hook[locale]}</p>
              <p className="mt-6 max-w-prose text-base leading-relaxed text-pretty text-pedra-700 sm:text-lg">
                {active.body[locale][0]}
              </p>
              <p className="mt-6 inline-flex rounded-full border border-mata-900/15 bg-areia-100/70 px-4 py-1.5 text-sm text-mata-800">
                {active.pressure[locale]}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button type="button" className="btn-primary" onClick={() => setOpenId(active.id)}>
                  {t.openService}
                </button>
                <a href="#agendar" data-therapist={therapist.id} className="btn-ghost">
                  {t.bookThis}
                </a>
              </div>
            </div>
          </div>
        )}

        <PlansBlock locale={locale} t={t} block={plans} />

        {rates && (
          <div>
            <p className="eyebrow text-madeira-500">{rates.eyebrow[locale]}</p>
            <h2 className="mt-3 font-serif text-display-sm text-mata-900">{rates.title[locale]}</h2>
            <p className="mt-4 max-w-prose text-base text-pretty text-pedra-700">{rates.window[locale]}</p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[28rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-mata-900/15 text-xs uppercase tracking-[0.14em] text-pedra-700">
                    <th className="py-3 pr-4 font-medium">{rates.columns.duration[locale]}</th>
                    <th className="py-3 pr-4 font-medium">{rates.columns.standard[locale]}</th>
                    <th className="py-3 font-medium text-mata-700">{rates.columns.at14[locale]}</th>
                  </tr>
                </thead>
                <tbody>
                  {rates.rows.map((row) => (
                    <tr key={row.duration.pt} className="border-b border-mata-900/10">
                      <td className="py-4 pr-4 font-medium text-mata-900">{row.duration[locale]}</td>
                      <td className="py-4 pr-4 text-pedra-700">{formatBRL(row.standard)}</td>
                      <td className="py-4 font-medium text-mata-800">{formatBRL(row.at14)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 rounded-2xl border border-mata-900/10 bg-areia-50 px-5 py-4 text-sm text-mata-900">
              {rates.afterHours[locale]}
            </p>
            <p className="mt-3 text-xs text-pedra-700">{rates.note[locale]}</p>
          </div>
        )}

        <PlansBlock locale={locale} t={t} block={teamPlans} />

        {teamRates && (
          <div>
            <p className="eyebrow text-madeira-500">{teamRates.eyebrow[locale]}</p>
            <h2 className="mt-3 font-serif text-display-sm text-mata-900">{teamRates.title[locale]}</h2>
            <p className="mt-4 max-w-prose text-base text-pretty text-pedra-700">{t.teamRatesIntro}</p>

            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-mata-900/15 text-xs uppercase tracking-[0.14em] text-pedra-700">
                    <th className="py-3 pr-4 font-medium">{teamRates.columns.massage[locale]}</th>
                    <th className="py-3 pr-4 font-medium">{teamRates.columns.h60[locale]}</th>
                    <th className="py-3 pr-4 font-medium">{teamRates.columns.h90[locale]}</th>
                    <th className="py-3 font-medium">{teamRates.columns.h120[locale]}</th>
                  </tr>
                </thead>
                <tbody>
                  {teamRates.rows.map((row) => (
                    <tr key={row.name.pt} className="border-b border-mata-900/10">
                      <td className="py-4 pr-4 font-medium text-mata-900">
                        {row.serviceId ? (
                          <button
                            type="button"
                            onClick={() => {
                              setTabId(row.serviceId);
                              setOpenId(row.serviceId);
                            }}
                            className="text-left underline-offset-4 hover:underline"
                          >
                            {row.name[locale]}
                          </button>
                        ) : (
                          row.name[locale]
                        )}
                      </td>
                      <td className="py-4 pr-4 text-pedra-700">{formatBRL(row.prices[0])}</td>
                      <td className="py-4 pr-4 text-pedra-700">{formatBRL(row.prices[1])}</td>
                      <td className="py-4 text-pedra-700">{formatBRL(row.prices[2])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-pedra-700">{t.teamRatesHint}</p>
          </div>
        )}

        <p className="max-w-prose text-sm text-pedra-700">{t.plansHumanNote}</p>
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
