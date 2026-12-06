import { PORTFOLIO_SAMPLES } from '../data/siteConfig';
import { ExternalLinkIcon } from './Icons';

export function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#0A1928] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
            PORTFOLIO
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI Advertising Creative Samples
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
            A selection of AI-powered advertising examples demonstrating
            different creative approaches, formats and presentation styles.
          </p>
        </div>

        {/* Three matching vertical 9:16 portfolio cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_SAMPLES.map((sample) => (
            <article
              key={sample.id}
              className="flex flex-col overflow-hidden rounded-xl border border-[rgba(0,229,229,0.2)] bg-[#0D2133] transition-colors duration-150 hover:border-[rgba(0,229,229,0.38)]"
            >
              {/* Vertical 9:16 media frame preserving original proportions; never autoplays */}
              <div className="p-4 pb-0">
                <div className="aspect-[9/16] w-full overflow-hidden rounded-lg border border-[rgba(0,229,229,0.16)] bg-[#07131F]">
                  {sample.mediaType === 'video' ? (
                    <video
                      src={sample.mediaUrl}
                      poster={sample.posterUrl}
                      controls
                      playsInline
                      preload="metadata"
                      aria-label={`${sample.title} (${sample.classification})`}
                      className="h-full w-full object-contain bg-[#07131F]"
                    >
                      Your browser does not support embedded video playback. Use
                      the View Sample link below to open the creative sample.
                    </video>
                  ) : (
                    <img
                      src={sample.mediaUrl}
                      alt={`${sample.title} — ${sample.classification}`}
                      className="h-full w-full object-contain bg-[#07131F]"
                    />
                  )}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#00E5E5]">
                    <span>{sample.classification}</span>
                    <span aria-hidden="true" className="text-[#B5C2D1]">
                      ·
                    </span>
                    <span className="text-[#B5C2D1]">{sample.formatLabel}</span>
                  </div>

                  <h3 className="mt-2 font-display text-lg font-bold text-white">
                    {sample.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#B5C2D1]">
                    {sample.summary}
                  </p>
                </div>

                {/* External sample link configured in src/data/siteConfig.ts */}
                <div className="mt-5 border-t border-[rgba(0,229,229,0.14)] pt-4">
                  <a
                    href={sample.viewSampleUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[rgba(0,229,229,0.34)] bg-[#0A1928] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#00E5E5] hover:text-[#00E5E5]"
                  >
                    <span>View Sample</span>
                    <ExternalLinkIcon className="h-4 w-4 shrink-0" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
