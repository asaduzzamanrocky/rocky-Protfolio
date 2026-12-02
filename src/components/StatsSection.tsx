import React from 'react';
import { RevealText, FadeUp } from './Reveal';
import { Floater, Dots, Sphere } from './Floaters';

const STATS = [
  { value: 10, suffix: '+', label: 'Years building websites' },
  { value: 60, suffix: '+', label: 'Live client websites' },
  { value: 3, suffix: '', label: 'Countries served: US, UK and Australia' },
  { value: 500, suffix: '+', label: 'Designers and developers mentored' },
];

export function StatsSection() {
  return (
    <section className="section has-floaters" aria-labelledby="stats-title" style={{ paddingTop: 0 }}>
      <Floater pos={{ top: '0%', right: '8%' }} depth={0.8} className="muted desk"><Dots cols={6} rows={4} /></Floater>
      <Floater pos={{ top: '18%', right: '30%' }} depth={1.3} className="desk"><Sphere size={40} /></Floater>
      <div className="wrap">
        <FadeUp>
          <span className="label">By the numbers</span>
        </FadeUp>
        <RevealText as="h2" className="display heading" lines={['A decade of', 'shipped work.']} />
        <dl className="stats" id="stats-title">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} className="stat" delay={i * 0.1}>
              <dd className="display" data-count={s.value} data-suffix={s.suffix}>
                {s.value}
                {s.suffix}
              </dd>
              <dt>{s.label}</dt>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
