import { PROCESS_STEPS } from '../data/siteConfig';

export function ProcessSection() {
  return (
    <section
      id="process"
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#0A1928] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
            COMPLETE PROCESS
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            From Idea to Active Campaign
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="flex flex-col rounded-xl border border-[rgba(0,229,229,0.18)] bg-[#0D2133] p-6 transition-colors duration-150 hover:border-[rgba(0,229,229,0.36)]"
            >
              <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#00E5E5] tabular-nums">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B5C2D1]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center font-display text-sm font-semibold tracking-[0.18em] text-[#B5C2D1] sm:text-base">
          Create. Test. Manage. Improve.
        </p>
      </div>
    </section>
  );
}
