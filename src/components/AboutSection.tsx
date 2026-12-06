import { BRAND_IDENTITY, PROFILE_PHOTO } from '../data/siteConfig';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#0A1928] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Portrait card: preserves original 266:337 proportions with object-cover centered on the person */}
          <div className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:max-w-none">
            <div className="overflow-hidden rounded-xl border border-[rgba(0,229,229,0.22)] bg-[#0D2133]">
              <div className="aspect-[266/337] w-full overflow-hidden bg-[#07131F]">
                <img
                  src={PROFILE_PHOTO.src}
                  alt={PROFILE_PHOTO.alt}
                  width={266}
                  height={337}
                  className="h-full w-full object-cover object-[50%_20%]"
                />
              </div>
              <div className="border-t border-[rgba(0,229,229,0.16)] px-5 py-4">
                <p className="font-display text-sm font-semibold text-white">
                  Founder of {BRAND_IDENTITY.name}
                </p>
                <p className="mt-0.5 text-xs text-[#B5C2D1]">
                  {BRAND_IDENTITY.descriptor}
                </p>
              </div>
            </div>
          </div>

          {/* About narrative */}
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
              ABOUT AD FUSION
            </p>
            <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Advertising Built Around the Client
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
              AD FUSION combines Meta Ads management with AI-powered creative
              production. Instead of forcing every business into the same
              advertising formula, the strategy, message, visuals and campaign
              structure are adapted to the client’s actual business, audience
              and goals.
            </p>

            {/* Core philosophy highlight (all-around hairline border, no thick left bar) */}
            <div className="mt-6 rounded-xl border border-[rgba(0,229,229,0.3)] bg-[#0D2133] px-6 py-5">
              <p className="font-display text-xl font-bold tracking-tight text-[#00E5E5] sm:text-2xl">
                {BRAND_IDENTITY.philosophy}
              </p>
            </div>

            <p className="mt-6 text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
              Whether the client runs an online store, a local clinic, a
              professional service or another legitimate business, the objective
              remains the same: create advertising that fits the business and
              build a practical system for testing, learning and improvement.
            </p>

            <div className="mt-6 border-t border-[rgba(0,229,229,0.16)] pt-5">
              <p className="text-sm leading-relaxed text-[#B5C2D1]">
                <span className="font-semibold text-white">
                  Does AD FUSION only manage Meta Ads?
                </span>{' '}
                No. AD FUSION manages Meta Ads and also creates AI-powered
                advertisements for those campaigns.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
