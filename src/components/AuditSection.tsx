import {
  AUDIT_MAILTO_URL,
  AUDIT_PRINCIPLES,
  AUDIT_STEPS,
  DIRECT_EMAIL_URL,
} from '../data/siteConfig';
import { MailIcon } from './Icons';

export function AuditSection() {
  return (
    <section
      id="audit"
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#07131F] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-[rgba(0,229,229,0.26)] bg-[#0D2133]">
          <div className="h-1 w-full bg-brand-gradient" />

          <div className="grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Audit overview and 4 steps */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
                FREE META ADS AUDIT
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Start With a Free Advertising Audit
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
                The initial audit is designed to identify visible opportunities
                in your Meta Ads approach, campaign structure and advertising
                creatives.
              </p>

              <ol className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {AUDIT_STEPS.map((step) => (
                  <li
                    key={step}
                    className="rounded-lg border border-[rgba(0,229,229,0.18)] bg-[#0A1928] px-4 py-3.5 text-sm font-medium text-white"
                  >
                    {step}
                  </li>
                ))}
              </ol>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={AUDIT_MAILTO_URL}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-[#00E5E5] px-6 py-3 text-sm font-bold tracking-wider text-[#07131F] transition-all duration-150 hover:bg-[#33ECEC] cta-primary-glow"
                >
                  <MailIcon className="h-4 w-4 shrink-0" />
                  <span>REQUEST FREE AUDIT BY EMAIL</span>
                </a>

                <a
                  href={DIRECT_EMAIL_URL}
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-lg border border-[rgba(0,229,229,0.34)] bg-[#0A1928] px-6 py-3 text-sm font-semibold tracking-wider text-white transition-colors duration-150 hover:border-[#00E5E5] hover:text-[#00E5E5]"
                >
                  EMAIL AD FUSION
                </a>
              </div>
            </div>

            {/* Right: Clear audit scope & security boundaries */}
            <div className="flex flex-col justify-center border-t border-[rgba(0,229,229,0.16)] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <h3 className="font-display text-base font-semibold text-white">
                How the Audit Works
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm leading-relaxed text-[#B5C2D1]">
                {AUDIT_PRINCIPLES.map((principle) => (
                  <li key={principle} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#00E5E5]"
                    />
                    <span>{principle}</span>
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
