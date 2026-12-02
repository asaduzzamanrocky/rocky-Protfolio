import React from 'react';

const WORDS = [
  'WordPress',
  'Elementor Pro',
  'WooCommerce',
  'Redesigns',
  'Website fixes',
  'Speed & SEO',
  'UI/UX design',
];

export function Marquee() {
  return (
    <section className="marquee" aria-label="What I work with">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} style={{ display: 'flex' }} aria-hidden={copy === 1}>
            {WORDS.map((w) => (
              <span key={w} className="marquee-item display">
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
