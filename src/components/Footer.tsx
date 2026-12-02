import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const links = [
    { label: 'LinkedIn', href: PERSONAL_INFO.links.linkedin },
    { label: 'Behance', href: PERSONAL_INFO.links.behance },
    { label: 'WhatsApp', href: PERSONAL_INFO.links.whatsapp },
    { label: 'Dev Design Grow', href: PERSONAL_INFO.links.agency },
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="display footer-sign" style={{ margin: 0 }}>{PERSONAL_INFO.name}</p>
          <p className="muted" style={{ margin: '1rem 0 0', maxWidth: '40ch' }}>
            WordPress &amp; Elementor developer in {PERSONAL_INFO.location}, working remotely with businesses in the
            US, UK and Australia.
          </p>
        </div>
        <nav aria-label="Elsewhere">
          <ul className="footer-links">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer noopener">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer-copy" style={{ margin: 0 }}>
          © {new Date().getFullYear()} {PERSONAL_INFO.name}
        </p>
      </div>
    </footer>
  );
}
