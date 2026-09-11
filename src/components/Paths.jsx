import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Paths({ dict }) {
  return (
    <section id="caminhos" className="section bg-areia-100">
      <div className="container-site">
        <SectionHeading eyebrow={dict.paths.title} title={dict.paths.intro} />

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-mata-900/10 md:grid-cols-3">
          {dict.paths.items.map((item, index) => (
            <Reveal
              key={item.title}
              delay={index * 140}
              className="group flex flex-col bg-areia-50 p-8 transition-colors duration-700 ease-calm hover:bg-areia-100/60 sm:p-10"
            >
              <p className="eyebrow text-madeira-500">{item.duration}</p>
              <h3 className="mt-6 text-2xl text-mata-900">{item.title}</h3>
              <p className="mt-4 flex-1 text-pretty text-pedra-700">{item.body}</p>
              <a
                href={item.href}
                className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-mata-700 transition-colors duration-300 hover:text-mata-900"
              >
                {item.cta}
                <span
                  aria-hidden="true"
                  className="transition-transform duration-500 ease-calm group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
