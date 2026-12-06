/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback } from 'react';
import { AboutSection } from './components/AboutSection';
import { AuditSection } from './components/AuditSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ProcessSection } from './components/ProcessSection';
import { ServicesSection } from './components/ServicesSection';

export default function App() {
  const navigateToSection = useCallback(
    (href: string, focusContact = false) => {
      const targetId = href.replace(/^#/, '');
      const element = document.getElementById(targetId);
      if (!element) return;

      const prefersReducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;

      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });

      if (window.location.hash !== href) {
        window.history.replaceState(null, '', href);
      }

      if (focusContact) {
        const focusTarget = document.getElementById('contact-email-primary');
        if (focusTarget) {
          window.setTimeout(() => {
            focusTarget.focus({ preventScroll: true });
          }, prefersReducedMotion ? 0 : 450);
        }
      }
    },
    [],
  );

  return (
    <div className="min-h-screen overflow-x-clip bg-[#07131F] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-[#00E5E5] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#07131F]"
      >
        Skip to main content
      </a>

      <Header onNavigateToSection={navigateToSection} />

      <main id="main-content">
        <HeroSection
          onRequestAudit={() => navigateToSection('#contact', true)}
          onViewPortfolio={() => navigateToSection('#portfolio', false)}
        />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <AuditSection />
        <PortfolioSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
