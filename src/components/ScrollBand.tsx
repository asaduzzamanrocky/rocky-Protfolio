import React from 'react';

/** Two giant lines that slide in opposite directions as the page scrolls. */
export function ScrollBand() {
  return (
    <section className="scroll-band" aria-label="Let's build your next website">
      <span className="display scroll-band-line" aria-hidden="true">Let’s build your next website</span>
      <span className="display scroll-band-line outline" aria-hidden="true">WordPress · Elementor · WooCommerce</span>
    </section>
  );
}
