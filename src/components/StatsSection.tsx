import React from 'react';
import { RevealText, FadeUp } from './Reveal';

const STATS = [
  { value: '10+', label: 'Years building websites' },
  { value: '60+', label: 'Live client websites' },
  { value: '3', label: 'Countries served: US, UK and Australia' },
  { value: '500+', label: 'Designers and developers mentored' },
];

export function StatsSection() {
  return (
    <section className="section" aria-labelledby="stats-title" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <FadeUp>
          <span className="label">By the numbers</span>
        </FadeUp>
        <RevealText as="h2" className="display heading" lines={['A decade of', 'shipped work.']} />
        <dl className="stats" id="stats-title">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} className="stat" delay={i * 0.1}>
              <dd className="display">{s.value}</dd>
              <dt>{s.label}</dt>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
