import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RevealText, FadeUp } from './Reveal';
import { AnalyticsService } from '../services/analyticsService';

export function HeroSection() {
  const reduce = useReducedMotion();

  return (
    <section id="hero" className="hero" aria-label="Introduction">
      <div className="wrap hero-top">
        <RevealText
          as="h2"
          className="display hero-roles"
          lines={['Design.', 'Build.', 'Fix.', 'Improve.']}
          immediate
          delay={0.35}
        />

        <FadeUp className="hero-intro" immediate delay={0.75} y={16}>
          <p>
            I'm Asaduzzaman Rocky, a <strong>WordPress &amp; Elementor developer</strong> with 10+ years and 60+ live
            sites for businesses in the US, UK and Australia.
          </p>
          <div className="hero-actions">
            <a
              href="#work"
              className="btn btn-ghost"
              onClick={() => AnalyticsService.trackEvent('cta_click', 'Hero: See my work')}
            >
              See my work
            </a>
            <a
              href="#contact"
              className="btn btn-primary"
              onClick={() => AnalyticsService.trackEvent('cta_click', 'Hero: Start a project')}
            >
              Start a project
            </a>
          </div>
        </FadeUp>
      </div>

      {/* Giant name sits behind the portrait */}
      <RevealText as="h1" className="display hero-name" lines={['Rocky']} by="letter" immediate delay={0.1} />

      <div className="hero-portrait-wrap">
      <motion.img
        src="/rocky-cutout.webp"
        alt="Asaduzzaman Rocky"
        className="hero-portrait"
        width={1005}
        height={1101}
        fetchPriority="high"
        initial={reduce ? false : { opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
      />
      </div>
      <div className="hero-fade" aria-hidden="true" />

      <FadeUp className="wrap hero-foot" immediate delay={1.2} y={0}>
        <span className="hero-cue">Scroll to see the work</span>
        <span className="status">
          <span className="status-dot" aria-hidden="true" />
          Available for remote contract work
        </span>
      </FadeUp>
    </section>
  );
}
