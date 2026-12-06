import { SERVICES } from '../data/siteConfig';

export function ServicesSection() {
  return (
    <section
      id="services"
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#07131F] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
            SERVICES
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            One Advertising System
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
            We combine campaign strategy, creative production, testing and
            management instead of treating them as disconnected services.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES.map((service) => (
            <article
              key={service.number}
              className="flex flex-col overflow-hidden rounded-xl border border-[rgba(0,229,229,0.18)] bg-[#0D2133] transition-colors duration-150 hover:border-[rgba(0,229,229,0.38)]"
            >
              <div className="h-0.5 w-full bg-brand-gradient opacity-80" />
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-xs font-bold tracking-[0.18em] text-[#00E5E5] tabular-nums">
                    SERVICE {service.number}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#B5C2D1] sm:text-base">
                  {service.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-2 border-t border-[rgba(0,229,229,0.14)] pt-5 text-sm text-[#B5C2D1] sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#3D7BFF]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
