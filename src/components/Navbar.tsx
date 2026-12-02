import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

const LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection }: { activeSection: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="wrap nav-inner" aria-label="Main">
        <a href="#hero" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <img src="/logo.png" alt="" width="24" height="16" />
          </span>
          <span className="brand-name">{PERSONAL_INFO.name}</span>
        </a>

        <ul className="nav-links">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={activeSection === l.id ? 'is-active' : ''}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="btn btn-primary nav-cta">
          Start a project
        </a>

        <button
          type="button"
          className={`burger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul>
              {LINKS.map((l, i) => (
                <li key={l.id} style={{ overflow: 'hidden' }}>
                  <motion.a
                    href={`#${l.id}`}
                    className="display big"
                    style={{ display: 'inline-block' }}
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.08 + i * 0.06 }}
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="mobile-menu-foot">
              <a href={`mailto:${PERSONAL_INFO.email}`}>{PERSONAL_INFO.email}</a>
              <a href={PERSONAL_INFO.links.whatsapp} target="_blank" rel="noreferrer noopener">
                WhatsApp {PERSONAL_INFO.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
