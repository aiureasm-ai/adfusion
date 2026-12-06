import { useEffect, useRef, useState } from 'react';
import { BRAND_ASSETS, BRAND_IDENTITY, NAV_ITEMS } from '../data/siteConfig';
import { CloseIcon, MenuIcon } from './Icons';

interface HeaderProps {
  onNavigateToSection: (href: string, focusContact?: boolean) => void;
}

export function Header({ onNavigateToSection }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const handleNavClick = (href: string, focusContact = false) => {
    setMenuOpen(false);
    onNavigateToSection(href, focusContact);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(0,229,229,0.18)] bg-[#07131F]/88 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark and single-line wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap rounded-md py-1 text-white transition-opacity duration-150 hover:opacity-90"
        >
          <img
            src={BRAND_ASSETS.markUrl}
            alt="AD FUSION mark"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0 rounded border border-[rgba(0,229,229,0.22)] object-contain"
          />
          <span className="font-display text-base font-bold tracking-[0.14em] text-white whitespace-nowrap sm:text-lg">
            {BRAND_IDENTITY.name}
          </span>
        </a>

        {/* Zone 2: Desktop single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#B5C2D1] underline-offset-4 transition-colors duration-150 hover:text-[#00E5E5] hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary header CTA (desktop) + Mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#contact', true);
            }}
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-[#00E5E5] px-4 py-2 text-xs font-bold tracking-wider text-[#07131F] transition-all duration-150 hover:bg-[#33ECEC] cta-primary-glow lg:inline-flex"
          >
            REQUEST FREE AUDIT
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[rgba(0,229,229,0.24)] bg-[#0A1928] text-white transition-colors duration-150 hover:border-[#00E5E5] hover:text-[#00E5E5] lg:hidden"
          >
            {menuOpen ? (
              <CloseIcon className="h-5 w-5" />
            ) : (
              <MenuIcon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[rgba(0,229,229,0.18)] bg-[#0A1928] px-4 pb-6 pt-4 sm:px-6 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-[#B5C2D1] transition-colors duration-150 hover:bg-[#0D2133] hover:text-[#00E5E5]"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="mt-4 border-t border-[rgba(0,229,229,0.14)] pt-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('#contact', true);
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#00E5E5] px-4 py-3 text-sm font-bold tracking-wider text-[#07131F] transition-colors duration-150 hover:bg-[#33ECEC]"
            >
              REQUEST FREE AUDIT
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
