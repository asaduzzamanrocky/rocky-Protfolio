import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { initScrollFx, gsap, ScrollTrigger } from './lib/scrollFx';
import { ScrollBand } from './components/ScrollBand';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StatsSection } from './components/StatsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PERSONAL_INFO } from './data/portfolioData';
import { AnalyticsService } from './services/analyticsService';

const SECTION_IDS = ['hero', 'services', 'work', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let tick: ((t: number) => void) | null = null;
    if (!reduce) {
      lenis = new Lenis({ smoothWheel: true, anchors: { offset: -72 } });
      lenis.on('scroll', ScrollTrigger.update);
      tick = (t: number) => lenis!.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }
    const cleanupFx = initScrollFx();
    return () => {
      cleanupFx();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  // Highlight the nav link for the section in view
  useEffect(() => {
    AnalyticsService.initialize();
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActiveSection(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] btn btn-primary">
        Skip to work
      </a>
      <Navbar activeSection={activeSection} />
      <main>
        <HeroSection />
        <Marquee />
        <ServicesSection />
        <ProjectsSection />
        <StatsSection />
        <ExperienceSection />
        <ScrollBand />
        <ContactSection />
      </main>
      <Footer />
      <a
        className="wa"
        href={PERSONAL_INFO.links.whatsapp}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Message me on WhatsApp"
        onClick={() => AnalyticsService.trackEvent('whatsapp_click', 'Floating button')}
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.24-1.37A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.1.82.83-3.03-.2-.31a8.23 8.23 0 1 1 6.95 3.84Zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.17.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.73 6.73 0 0 1-1.98-1.22 7.45 7.45 0 0 1-1.37-1.7c-.14-.25 0-.39.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.73 2.73 0 0 0-.85 2.03 4.74 4.74 0 0 0 1 2.52 10.86 10.86 0 0 0 4.16 3.68c.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.46-.6 1.66-1.17.21-.58.21-1.07.15-1.17-.06-.11-.23-.17-.47-.29Z" />
        </svg>
      </a>
    </>
  );
}
