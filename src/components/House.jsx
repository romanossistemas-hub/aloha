import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { siteConfig } from '@/content/site.config';

export default function House({ dict }) {
  return (
    <section id="a-casa" className="grain relative overflow-hidden bg-mata-900 py-section">
      <div className="absolute -right-40 top-1/4 h-[34rem] w-[34rem] rounded-full bg-agua-600/10 blur-[130px]" />

      <div className="container-site relative">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow={dict.house.eyebrow}
              title={dict.house.title}
              intro={dict.house.body}
              tone="light"
            />

            <Reveal
              delay={240}
              className="mt-12 rounded-2xl border border-areia-100/15 bg-mata-950/40 p-7"
            >
              <h3 className="text-xl text-areia-100">{dict.house.quiet.title}</h3>
              <p className="mt-3 text-pretty text-areia-200/70">{dict.house.quiet.body}</p>
            </Reveal>
          </div>

          <div className="grid gap-px overflow-hidden rounded-2xl bg-areia-100/10 sm:grid-cols-2">
            {dict.house.features.map((feature, index) => (
              <Reveal
                key={feature.title}
                delay={index * 90}
                className="bg-mata-900/80 p-6 transition-colors duration-700 ease-calm hover:bg-mata-800/80"
              >
                <h3 className="font-serif text-lg text-areia-100">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-areia-200/60">{feature.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {!siteConfig.phases.photoGallery ? (
          <Reveal delay={200} className="mt-16">
            <div className="mask-fade-b relative h-40 overflow-hidden rounded-2xl border border-areia-100/10 bg-gradient-to-br from-mata-800 via-mata-700/60 to-madeira-700/30 sm:h-52">
              <div className="absolute inset-0 grain" />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-areia-200/40">
              {dict.house.galleryNote}
            </p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
