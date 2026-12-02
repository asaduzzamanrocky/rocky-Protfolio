import React from 'react';
import { RevealText, FadeUp } from './Reveal';

const SERVICES = [
  { title: 'Build a website', description: 'Business websites, landing pages and custom builds in WordPress and Elementor.' },
  { title: 'Fix a website', description: 'Bugs, broken layouts, forms that don’t send, and pages that fall apart on mobile.' },
  { title: 'Redesign a website', description: 'A modern look, clearer structure and a better experience for your visitors.' },
  { title: 'Improve a website', description: 'Faster load times, better SEO, accessibility and more enquiries from the same traffic.' },
  { title: 'Custom development', description: 'WooCommerce stores, booking flows and web apps built with the right tool for the job.' },
];

const STEPS = [
  { title: 'Understand the problem', description: 'What’s really stopping your site from working for your business.' },
  { title: 'Design the solution', description: 'Structure, user flow and design, agreed with you before any build starts.' },
  { title: 'Build the experience', description: 'Developed on the right platform, responsive and tested on real devices.' },
  { title: 'Optimize for growth', description: 'Speed, SEO and conversion improvements after launch.' },
];

export function ServicesSection() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="split">
          <div>
            <FadeUp>
              <span className="label">What I do</span>
            </FadeUp>
            <RevealText className="display heading" lines={['I build, fix', 'and improve', 'websites.']} />
            <FadeUp delay={0.15}>
              <p className="lead" style={{ marginTop: '2rem' }}>
                I turn website problems into practical solutions, from the first design decision to launch and
                beyond. Healthcare, corporate, e-commerce: each project gets the platform that fits it, not a
                one-size-fits-all build.
              </p>
            </FadeUp>
          </div>

          <ul className="service-list">
            {SERVICES.map((s, i) => (
              <FadeUp as="li" key={s.title} className="service-item" delay={i * 0.07}>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </FadeUp>
            ))}
          </ul>
        </div>

        <div className="process">
          <FadeUp>
            <span className="label">How I work</span>
          </FadeUp>
          <div className="process-bar" aria-hidden="true"><span /></div>
          <ol className="process-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="process-step">
                <span className="n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
