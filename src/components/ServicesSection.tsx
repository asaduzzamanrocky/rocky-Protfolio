import React from 'react';
import { Code2, Wrench, RefreshCw, TrendingUp, Blocks, Search, PenTool, Rocket } from 'lucide-react';
import { RevealText, FadeUp } from './Reveal';
import { Floater, Sphere, Squiggle, Plus } from './Floaters';

const SERVICES = [
  { icon: Code2, title: 'Build a website', description: 'Business websites, landing pages and custom builds in WordPress and Elementor.' },
  { icon: Wrench, title: 'Fix a website', description: 'Bugs, broken layouts, forms that don’t send, and pages that fall apart on mobile.' },
  { icon: RefreshCw, title: 'Redesign a website', description: 'A modern look, clearer structure and a better experience for your visitors.' },
  { icon: TrendingUp, title: 'Improve a website', description: 'Faster load times, better SEO, accessibility and more enquiries from the same traffic.' },
  { icon: Blocks, title: 'Custom development', description: 'WooCommerce stores, booking flows and web apps built with the right tool for the job.' },
];

const STEPS = [
  { icon: Search, title: 'Understand the problem', description: 'What’s really stopping your site from working for your business.' },
  { icon: PenTool, title: 'Design the solution', description: 'Structure, user flow and design, agreed with you before any build starts.' },
  { icon: Code2, title: 'Build the experience', description: 'Developed on the right platform, responsive and tested on real devices.' },
  { icon: Rocket, title: 'Optimize for growth', description: 'Speed, SEO and conversion improvements after launch.' },
];

export function ServicesSection() {
  return (
    <section id="services" className="section has-floaters">
      <Floater pos={{ top: '4%', right: '4%' }} depth={1.2} className="desk"><Sphere size={58} /></Floater>
      <Floater pos={{ top: '34%', left: '3%' }} depth={0.8} className="soft desk"><Squiggle width={110} /></Floater>
      <Floater pos={{ top: '58%', left: '38%' }} depth={0.6} className="muted desk"><Plus size={24} /></Floater>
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
                <div className="service-title">
                  <span className="icon-badge" aria-hidden="true"><s.icon size={20} strokeWidth={1.8} /></span>
                  <h3>{s.title}</h3>
                </div>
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
                <div className="process-head">
                  <span className="n">{i + 1}</span>
                  <span className="icon-badge" aria-hidden="true"><s.icon size={18} strokeWidth={1.8} /></span>
                </div>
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
