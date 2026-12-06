import {
  ADVERTISING_SYSTEM_PILLARS,
  BRAND_ASSETS,
  BRAND_IDENTITY,
  SUPPORTED_INDUSTRIES,
} from '../data/siteConfig';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { ArrowRightIcon } from './Icons';

interface HeroSectionProps {
  onRequestAudit: () => void;
  onViewPortfolio: () => void;
}

export function HeroSection({
  onRequestAudit,
  onViewPortfolio,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative border-b border-[rgba(0,229,229,0.18)] bg-tech-grid"
    >
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Hero hierarchy */}
          <div className="flex flex-col justify-center animate-fade-up lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#00E5E5] sm:text-sm">
              {BRAND_IDENTITY.eyebrow}
            </p>

            <p className="mt-4 font-display text-2xl font-extrabold tracking-[0.16em] text-white sm:text-3xl">
              {BRAND_IDENTITY.name}
            </p>

            <h1 className="mt-2 max-w-2xl text-balance font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {BRAND_IDENTITY.descriptor}
            </h1>

            <p className="mt-4 font-display text-sm font-semibold tracking-[0.24em] text-[#B5C2D1] sm:text-base">
              {BRAND_IDENTITY.slogan}
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
              {BRAND_IDENTITY.positioning}
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={onRequestAudit}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#00E5E5] px-6 py-3 text-sm font-bold tracking-wider text-[#07131F] transition-all duration-150 hover:bg-[#33ECEC] cta-primary-glow cursor-pointer"
              >
                <span>REQUEST FREE AUDIT</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onViewPortfolio}
                className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-[rgba(0,229,229,0.34)] bg-[#0D2133] px-6 py-3 text-sm font-semibold tracking-wider text-white transition-colors duration-150 hover:border-[#00E5E5] hover:text-[#00E5E5] cursor-pointer"
              >
                VIEW CREATIVE SAMPLES
              </button>
            </div>

            <p className="mt-7 border-t border-[rgba(0,229,229,0.14)] pt-5 text-sm font-medium tracking-wide text-[#B5C2D1]">
              {BRAND_IDENTITY.capabilityLine}
            </p>
          </div>

          {/* Right column: Supplied AD FUSION logo + Complete 5-part system */}
          <div className="flex flex-col justify-between overflow-hidden rounded-xl border border-[rgba(0,229,229,0.22)] bg-[#0D2133] animate-fade-up lg:col-span-5">
            <div className="h-1 w-full bg-brand-gradient" />

            {/* Preserves original 778x623 aspect ratio without stretching, cropping, or recolouring */}
            <div className="bg-[#07131F] p-3 sm:p-4">
              <div className="aspect-[778/623] w-full overflow-hidden rounded-lg border border-[rgba(0,229,229,0.16)] bg-[#07131F]">
                <img
                  src={
                    prefersReducedMotion
                      ? BRAND_ASSETS.staticLogoUrl
                      : BRAND_ASSETS.animatedLogoUrl
                  }
                  alt="AD FUSION — Built Around Clients logo"
                  width={778}
                  height={623}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            <div className="border-t border-[rgba(0,229,229,0.16)] p-5 sm:p-6">
              <h2 className="font-display text-sm font-semibold tracking-wide text-white">
                Complete Advertising System
              </h2>
              <ol className="mt-3 space-y-2 text-sm text-[#B5C2D1]">
                {ADVERTISING_SYSTEM_PILLARS.map((step) => (
                  <li key={step} className="leading-snug">
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Full-width positioning strip: Meta Ads management + AI ads across all legitimate business types */}
        <div className="mt-12 rounded-xl border border-[rgba(0,229,229,0.18)] bg-[#0A1928] p-6 sm:mt-16 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-display text-lg font-semibold text-white">
                Built for Businesses Across Industries
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B5C2D1]">
                AD FUSION is not limited to e-commerce. Any legitimate online or
                local business using or preparing to launch Meta Ads can apply
                this system.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-white sm:grid-cols-2 md:grid-cols-3">
                {SUPPORTED_INDUSTRIES.map((industry) => (
                  <li
                    key={industry}
                    className="flex items-center gap-2.5 border-b border-[rgba(0,229,229,0.1)] pb-2 text-[#B5C2D1]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 bg-[#00E5E5]"
                    />
                    <span>{industry}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
