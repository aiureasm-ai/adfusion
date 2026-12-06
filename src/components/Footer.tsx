import {
  BRAND_ASSETS,
  BRAND_IDENTITY,
  CONTACT_LINKS,
} from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-[#07131F] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[rgba(0,229,229,0.16)] pb-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <img
              src={BRAND_ASSETS.markUrl}
              alt="AD FUSION mark"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded border border-[rgba(0,229,229,0.22)] object-contain"
            />
            <div>
              <p className="font-display text-base font-bold tracking-[0.16em] text-white">
                {BRAND_IDENTITY.name}
              </p>
              <p className="mt-1 text-xs font-medium tracking-[0.16em] text-[#00E5E5]">
                {BRAND_IDENTITY.eyebrow}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-[0.18em] text-[#B5C2D1]">
                {BRAND_IDENTITY.slogan}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer contact links"
            className="flex flex-wrap items-center gap-6 text-sm font-medium text-[#B5C2D1]"
          >
            <a
              href={CONTACT_LINKS.emailUrl}
              className="py-1 transition-colors duration-150 hover:text-[#00E5E5] hover:underline underline-offset-4"
            >
              Email
            </a>
            <a
              href={CONTACT_LINKS.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 transition-colors duration-150 hover:text-[#00E5E5] hover:underline underline-offset-4"
            >
              LinkedIn
            </a>
            <a
              href={CONTACT_LINKS.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 transition-colors duration-150 hover:text-[#00E5E5] hover:underline underline-offset-4"
            >
              Facebook
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-[#B5C2D1] sm:flex-row sm:items-center">
          <p>© 2026 AD FUSION. All rights reserved.</p>
          <p>
            Meta Ads management and AI-powered advertising creatives tailored to
            the client.
          </p>
        </div>
      </div>
    </footer>
  );
}
