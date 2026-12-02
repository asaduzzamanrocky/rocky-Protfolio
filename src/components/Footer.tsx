import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Linkedin, Palette, MessageCircle, Globe } from 'lucide-react';

export function Footer() {
  const links = [
    { icon: Linkedin, label: 'LinkedIn', href: PERSONAL_INFO.links.linkedin },
    { icon: Palette, label: 'Behance', href: PERSONAL_INFO.links.behance },
    { icon: MessageCircle, label: 'WhatsApp', href: PERSONAL_INFO.links.whatsapp },
    { icon: Globe, label: 'Dev Design Grow', href: PERSONAL_INFO.links.agency },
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
                <a href={l.href} target="_blank" rel="noreferrer noopener" className="inline-icon"><l.icon size={17} /> {l.label}</a>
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
