import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RevealText, FadeUp } from './Reveal';
import { AnalyticsService } from '../services/analyticsService';
import { Code2, LayoutTemplate, ShoppingCart, Gauge } from 'lucide-react';
import { Floater, Chip, Ring, Cube, Plus, Dots, Sphere } from './Floaters';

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

      {/* Floating objects: "back" sit behind the portrait, "front" in front of it */}
      <div className="hero-floaters">
        <Floater pos={{ top: '30%', right: '27%' }} depth={0.6} className="back desk"><Ring size={150} /></Floater>
        <Floater pos={{ bottom: '30%', right: '6%' }} depth={0.6} className="back mob"><Ring size={70} /></Floater>
        <Floater pos={{ top: '34%', left: '33%' }} depth={0.8} className="back muted desk"><Cube size={84} /></Floater>
        <Floater pos={{ top: '40%', left: '47%' }} depth={0.5} className="back soft"><Plus size={22} /></Floater>
        <Floater pos={{ top: '62%', left: '9%' }} depth={1.5} className="front"><Sphere size={64} /></Floater>
        <Floater pos={{ top: '78%', right: '6%' }} depth={0.7} className="back muted desk"><Dots /></Floater>
        <Floater pos={{ top: '52%', left: '22%' }} depth={1.2} className="front desk"><Chip icon={Code2} label="WordPress" /></Floater>
        <Floater pos={{ top: '45%', right: '15%' }} depth={1.4} className="front desk"><Chip icon={LayoutTemplate} label="Elementor Pro" /></Floater>
        <Floater pos={{ top: '68%', right: '19%' }} depth={1.1} className="front desk"><Chip icon={ShoppingCart} label="WooCommerce" /></Floater>
        <Floater pos={{ top: '72%', left: '27%' }} depth={0.9} className="front desk"><Chip icon={Gauge} label="Speed & SEO" /></Floater>
      </div>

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
