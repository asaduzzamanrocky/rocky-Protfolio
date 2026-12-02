import React from 'react';
import { EXPERIENCES } from '../data/portfolioData';
import { RevealText, FadeUp } from './Reveal';

export function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <FadeUp>
          <span className="label">Experience</span>
        </FadeUp>
        <RevealText className="display heading" lines={['Where I’ve', 'worked.']} />

        <div className="xp-wrap">
        <div className="xp-progress" aria-hidden="true"><span /></div>
        <ol className="xp-list">
          {EXPERIENCES.map((x, i) => {
            const [start, end] = x.period.split(/\s+[–-]\s+/);
            return (
              <FadeUp as="li" key={x.id} className="xp-row" delay={Math.min(i, 4) * 0.05} y={18}>
                <div className="xp-period">
                  {start}
                  {end && (
                    <>
                      {' – '}
                      {x.isCurrent ? <span className="now">Present</span> : end}
                    </>
                  )}
                </div>
                <div>
                  <h3 className="xp-role">{x.role}</h3>
                  <div className="xp-company">
                    {x.company} <span>· {x.location}</span>
                  </div>
                </div>
                <ul className="xp-points">
                  {x.bulletPoints.slice(0, 2).map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </FadeUp>
            );
          })}
        </ol>
        </div>
      </div>
    </section>
  );
}
