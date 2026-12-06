import { CONTACT_LINKS } from '../data/siteConfig';
import {
  ArrowRightIcon,
  FacebookIcon,
  LinkedInIcon,
  MailIcon,
} from './Icons';

export function ContactSection() {
  return (
    <section
      id="contact"
      tabIndex={-1}
      className="border-b border-[rgba(0,229,229,0.18)] bg-[#07131F] py-16 focus:outline-none sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00E5E5]">
            CONTACT
          </p>
          <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let’s Discuss Your Advertising
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#B5C2D1] sm:text-lg">
            Tell us about your business, what you currently advertise and where
            you believe the campaign needs improvement.
          </p>
        </div>

        {/* Exactly three consistent primary contact cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Card 1: Email (stretched primary link + separate z-10 secondary enquiry link, zero nested <a> tags) */}
          <div className="group relative flex flex-col justify-between rounded-xl border border-[rgba(0,229,229,0.22)] bg-[#0D2133] p-6 transition-colors duration-150 hover:border-[#00E5E5]">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(0,229,229,0.25)] bg-[#0A1928] text-[#00E5E5]">
                <MailIcon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {CONTACT_LINKS.emailLabel}
              </h3>

              <p className="mt-2 break-all text-sm font-medium text-[#00E5E5]">
                {CONTACT_LINKS.emailAddress}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#B5C2D1]">
                Send an email directly or open a pre-filled project enquiry
                draft.
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <a
                id="contact-email-primary"
                href={CONTACT_LINKS.emailUrl}
                className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg bg-[#00E5E5] px-4 py-2.5 text-sm font-bold text-[#07131F] transition-colors duration-150 hover:bg-[#33ECEC] after:absolute after:inset-0 after:rounded-xl after:content-['']"
              >
                <span>{CONTACT_LINKS.emailLabel}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </a>

              <a
                href={CONTACT_LINKS.projectEnquiryUrl}
                className="relative z-10 inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[rgba(0,229,229,0.3)] bg-[#0A1928] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:border-[#00E5E5] hover:text-[#00E5E5]"
              >
                <span>Send Project Enquiry</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Card 2: LinkedIn */}
          <a
            href={CONTACT_LINKS.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-[rgba(0,229,229,0.22)] bg-[#0D2133] p-6 transition-colors duration-150 hover:border-[#00E5E5]"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(0,229,229,0.25)] bg-[#0A1928] text-[#00E5E5]">
                <LinkedInIcon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {CONTACT_LINKS.linkedin.label}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#00E5E5]">
                {CONTACT_LINKS.linkedin.handle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#B5C2D1]">
                Connect professionally on LinkedIn to discuss Meta Ads
                management and AI creative production.
              </p>
            </div>

            <div className="mt-6">
              <span className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[rgba(0,229,229,0.3)] bg-[#0A1928] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 group-hover:border-[#00E5E5] group-hover:text-[#00E5E5]">
                <span>{CONTACT_LINKS.linkedin.label}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </span>
            </div>
          </a>

          {/* Card 3: Facebook */}
          <a
            href={CONTACT_LINKS.facebook.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-[rgba(0,229,229,0.22)] bg-[#0D2133] p-6 transition-colors duration-150 hover:border-[#00E5E5]"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(0,229,229,0.25)] bg-[#0A1928] text-[#00E5E5]">
                <FacebookIcon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-white">
                {CONTACT_LINKS.facebook.label}
              </h3>

              <p className="mt-2 text-sm font-medium text-[#00E5E5]">
                {CONTACT_LINKS.facebook.handle}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#B5C2D1]">
                Message AD FUSION directly on Facebook to start a conversation
                about your advertising.
              </p>
            </div>

            <div className="mt-6">
              <span className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[rgba(0,229,229,0.3)] bg-[#0A1928] px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 group-hover:border-[#00E5E5] group-hover:text-[#00E5E5]">
                <span>{CONTACT_LINKS.facebook.label}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
