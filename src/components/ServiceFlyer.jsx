export const POWER_FLOW_ID = 'therapeutic-power-flow';
export const LOMI_ID = 'lomi-malie-reset';
export const ALOHA_ID = 'aloha-sabai-experience';

function GoldLeaf({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M32 4c8 10 22 18 24 32-10 2-18 8-24 24C26 46 18 38 8 36 10 22 24 14 32 4Z"
      />
      <path fill="#1a3a28" opacity="0.25" d="M32 8c0 18-4 28-8 48 8-8 12-22 12-40 0-4-2-6-4-8Z" />
    </svg>
  );
}

function Waves({ className }) {
  return (
    <svg viewBox="0 0 64 24" className={className} aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" d="M4 16c6-10 12-10 18 0s12 10 18 0 12-10 18 0" />
    </svg>
  );
}

function Lotus({ className }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path fill="currentColor" d="M32 10c4 10 6 16 6 22 0 4-2 8-6 12-4-4-6-8-6-12 0-6 2-12 6-22Z" />
      <path fill="currentColor" d="M18 22c8 6 12 12 14 20-8 2-14 2-22-2 2-8 4-14 8-18Z" />
      <path fill="currentColor" d="M46 22c-8 6-12 12-14 20 8 2 14 2 22-2-2-8-4-14-8-18Z" />
      <path fill="currentColor" d="M10 40c10 2 16 4 22 6-8 6-16 8-26 6 0-6 2-10 4-12Z" />
      <path fill="currentColor" d="M54 40c-10 2-16 4-22 6 8 6 16 8 26 6 0-6-2-10-4-12Z" />
    </svg>
  );
}

function SideLines({ from, tone = 'gold' }) {
  const origin = from === 'left' ? 'origin-left' : 'origin-right';
  const color =
    tone === 'navy'
      ? from === 'left'
        ? 'bg-gradient-to-r from-[#c9a24a] to-transparent'
        : 'bg-gradient-to-l from-[#c9a24a] to-transparent'
      : from === 'left'
        ? 'bg-gradient-to-r from-[#f6d48a] to-transparent'
        : 'bg-gradient-to-l from-[#f6d48a] to-transparent';

  return (
    <span className="relative mx-1 flex h-4 min-w-[2.2rem] flex-1 items-center sm:min-w-[3.5rem]" aria-hidden="true">
      <span className={`absolute inset-x-0 top-0.5 h-[2px] rounded-full ${origin} ${color} animate-line-draw`} />
      <span className={`absolute inset-x-0 bottom-0.5 h-px rounded-full ${origin} ${color} animate-line-draw`} />
    </span>
  );
}

function GoldRule() {
  return <span className="mx-auto block h-px w-24 bg-gradient-to-r from-transparent via-[#c9a24a] to-transparent" />;
}

function splitName(name) {
  const parts = name.trim().split(/\s+/);
  return { lead: parts[0] || name, power: parts.slice(1).join(' ') || name };
}

function WaveEdge({ color }) {
  return (
    <svg
      className="absolute inset-x-0 bottom-[-1px] z-[6] h-14 w-full sm:h-20"
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={{ color }}
    >
      <path fill="currentColor" d="M0 36 C 240 0 480 78 720 36 C 960 -4 1200 70 1440 24 L1440 80 L0 80 Z" />
    </svg>
  );
}

function LomiHero({ service, locale, titleId }) {
  return (
    <div className="relative isolate min-h-[24rem] overflow-hidden sm:min-h-[30rem]">
      <img
        src="/images/services/lomi-malie-shell.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#F7F3EA] via-transparent to-[#d7ecf5]/25" />
      <div className="relative z-[2] flex min-h-[24rem] flex-col items-center px-6 pt-8 text-center sm:min-h-[30rem] sm:pt-10">
        <Waves className="h-6 w-16 text-[#1b3a52]" />
        <h3
          id={titleId}
          className="mt-3 font-serif text-[clamp(2.1rem,7vw,3.4rem)] font-light leading-tight text-[#14324a]"
        >
          {service.name[locale]}
        </h3>
        <p className="mt-2 max-w-sm font-serif text-lg italic text-[#2a4a62] sm:text-xl">{service.subtitle[locale]}</p>
      </div>
    </div>
  );
}

function AlohaHero({ service, locale, titleId }) {
  return (
    <div className="relative isolate min-h-[22rem] overflow-hidden sm:min-h-[26rem]">
      <img
        src="/images/services/aloha-sabai-monstera.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0d2418]/80 via-[#0d2418]/35 to-transparent" />
      <div className="relative z-[2] flex min-h-[22rem] flex-col justify-end px-8 pb-16 pt-16 sm:min-h-[26rem] sm:px-12 sm:pb-20">
        <GoldLeaf className="h-10 w-10 text-[#d4b056]" />
        <h3
          id={titleId}
          className="mt-4 max-w-xs font-serif text-[clamp(2.4rem,8vw,3.6rem)] font-light leading-[0.95] text-white"
        >
          {service.name[locale].replace(/\s+Experience$/i, '')}
          <br />
          Experience
        </h3>
        <p className="mt-3 font-serif text-lg italic text-[#e8d9a8]">{service.subtitle[locale]}</p>
        <span className="mt-4 h-px w-24 bg-[#d4b056]" />
      </div>
      <WaveEdge color="#FBF6EC" />
    </div>
  );
}

function PowerHero({ service, locale, titleId }) {
  const { lead, power } = splitName(service.name[locale]);

  return (
    <div className="relative isolate min-h-[22rem] overflow-hidden sm:min-h-[28rem]">
      <img
        src="/images/services/power-flow-sunset.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_38%]"
      />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#2a1008]/25 via-transparent to-[#1a0a06]/70" />
      <div
        className="pointer-events-none absolute left-1/2 top-[26%] z-[2] h-40 w-40 -translate-x-1/2 -translate-y-1/2 sm:h-52 sm:w-52"
        aria-hidden="true"
      >
        <span className="absolute left-1/2 top-1/2 h-[190%] w-[190%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ff7a1a]/30 blur-3xl animate-slow-breath" />
        <span className="absolute left-1/2 top-1/2 h-[130%] w-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffc14a]/25 blur-2xl animate-sun-rise" />
      </div>
      <div className="relative z-[5] flex min-h-[22rem] flex-col items-center justify-end pb-20 pt-24 sm:min-h-[28rem] sm:pb-24">
        <div className="mx-auto w-full max-w-2xl px-4 text-center">
          <p className="font-display text-[0.95rem] font-medium uppercase tracking-[0.42em] text-white drop-shadow-md sm:text-lg">
            {lead}
          </p>
          <div className="mt-2 flex items-center">
            <SideLines from="right" />
            <h3
              id={titleId}
              className="shrink-0 px-1 font-display text-[clamp(2rem,8vw,3.6rem)] font-bold uppercase leading-none tracking-tight text-white [text-shadow:0_2px_0_#c45a12,0_12px_28px_rgba(80,20,0,0.5)]"
            >
              {power}
            </h3>
            <SideLines from="left" />
          </div>
          <p className="mt-3 flex items-center justify-center font-display text-[0.68rem] font-medium uppercase tracking-[0.28em] text-[#f3c57a] sm:text-xs">
            <SideLines from="right" />
            <span className="shrink-0 px-2">{service.subtitle[locale]}</span>
            <SideLines from="left" />
          </p>
        </div>
      </div>
      <WaveEdge color="#FBF6EC" />
    </div>
  );
}

function LomiBody({ service, locale, shown, children }) {
  const rest = shown.slice(1);
  return (
    <div className="space-y-5 bg-[#F7F3EA] px-6 pb-8 pt-2 text-center sm:px-12 sm:pb-10">
      <h4 className="font-serif text-2xl italic text-[#14324a] sm:text-3xl">{service.hook[locale]}</h4>
      <p className="mx-auto max-w-prose text-base leading-relaxed text-[#3d4a52] sm:text-lg">{shown[0]}</p>
      <h4 className="pt-2 font-serif text-2xl italic text-[#14324a] sm:text-3xl">{service.pressure[locale]}</h4>
      {rest.map((paragraph) => (
        <p key={paragraph.slice(0, 36)} className="mx-auto max-w-prose text-base leading-relaxed text-[#3d4a52] sm:text-lg">
          {paragraph}
        </p>
      ))}
      {children ? <div className="flex flex-wrap items-center justify-center gap-3 pt-3">{children}</div> : null}
    </div>
  );
}

function AlohaBody({ service, locale, shown, children }) {
  const rest = shown.slice(1);
  return (
    <div className="space-y-5 bg-[#FBF6EC] px-6 pb-8 pt-4 text-center sm:px-12 sm:pb-10">
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-10 bg-[#c9a24a]" />
        <h4 className="font-serif text-2xl italic text-[#16381f] sm:text-3xl">{service.hook[locale]}</h4>
        <span className="h-px w-10 bg-[#c9a24a]" />
      </div>
      <p className="mx-auto max-w-prose text-base leading-relaxed text-[#3d4a3a] sm:text-lg">{shown[0]}</p>
      <div className="flex items-center justify-center gap-4 pt-2 text-[#16381f]">
        <Lotus className="h-9 w-9 text-[#c9a24a]" />
        <span className="h-8 w-px bg-[#c9a24a]" />
        <h4 className="font-serif text-xl italic sm:text-2xl">{service.pressure[locale]}</h4>
      </div>
      {rest.map((paragraph) => (
        <p key={paragraph.slice(0, 36)} className="mx-auto max-w-prose text-base leading-relaxed text-[#3d4a3a] sm:text-lg">
          {paragraph}
        </p>
      ))}
      <GoldRule />
      {children ? <div className="flex flex-wrap items-center justify-center gap-3 pt-1">{children}</div> : null}
    </div>
  );
}

function PowerBody({ service, locale, shown, children }) {
  return (
    <div className="space-y-5 bg-[#FBF6EC] px-6 pb-8 pt-1 text-center sm:px-10 sm:pb-10">
      <h4 className="font-serif text-2xl font-light text-[#4a2a12] sm:text-3xl">{service.hook[locale]}</h4>
      {shown.map((paragraph) => (
        <p key={paragraph.slice(0, 36)} className="mx-auto max-w-prose text-base leading-relaxed text-[#6a5340] sm:text-lg">
          {paragraph}
        </p>
      ))}
      <p className="mx-auto inline-flex rounded-full bg-gradient-to-r from-[#c45a12] to-[#e08a2a] px-5 py-2 font-display text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white shadow-md shadow-[#c45a12]/25">
        {service.pressure[locale]}
      </p>
      {children ? <div className="flex flex-wrap items-center justify-center gap-3 pt-2">{children}</div> : null}
    </div>
  );
}

export default function ServiceFlyer({ service, locale, full = false, titleId, children }) {
  const paragraphs = service.body[locale];
  const shown = full ? paragraphs : paragraphs.slice(0, 2);
  const id = service.id;

  return (
    <article className="overflow-hidden bg-[#FBF6EC]">
      {id === LOMI_ID ? <LomiHero service={service} locale={locale} titleId={titleId} /> : null}
      {id === ALOHA_ID ? <AlohaHero service={service} locale={locale} titleId={titleId} /> : null}
      {id === POWER_FLOW_ID ? <PowerHero service={service} locale={locale} titleId={titleId} /> : null}

      {id === LOMI_ID ? (
        <LomiBody service={service} locale={locale} shown={shown}>
          {children}
        </LomiBody>
      ) : null}
      {id === ALOHA_ID ? (
        <AlohaBody service={service} locale={locale} shown={shown}>
          {children}
        </AlohaBody>
      ) : null}
      {id === POWER_FLOW_ID ? (
        <PowerBody service={service} locale={locale} shown={full ? paragraphs : paragraphs.slice(0, 1)}>
          {children}
        </PowerBody>
      ) : null}
    </article>
  );
}

export function hasFlyer(serviceId) {
  return serviceId === LOMI_ID || serviceId === ALOHA_ID || serviceId === POWER_FLOW_ID;
}
