import React from 'react';
import type { LucideIcon } from 'lucide-react';

/* ------------------------------------------------------------------
   Decorative floating objects. All are aria-hidden.
   Structure: .floater (scroll parallax) > .floater-m (mouse) > .floater-i (idle bob)
   ------------------------------------------------------------------ */

type FloaterProps = {
  /** Position, e.g. { top: '30%', left: '12%' } */
  pos: React.CSSProperties;
  /** Parallax depth: higher moves more on scroll and mouse. */
  depth?: number;
  className?: string;
  children: React.ReactNode;
};

export function Floater({ pos, depth = 1, className = '', children }: FloaterProps) {
  return (
    <div className={`floater ${className}`} style={pos} data-depth={depth} aria-hidden="true">
      <div className="floater-m">
        <div className="floater-i">{children}</div>
      </div>
    </div>
  );
}

/** Glass chip with an icon and a label. */
export function Chip({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="chip">
      <span className="chip-icon">
        <Icon size={16} strokeWidth={2} />
      </span>
      {label}
    </span>
  );
}

/** Glowing green ring. */
export function Ring({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" className="shape">
      <defs>
        <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2ee381" />
          <stop offset="1" stopColor="#00b95a" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="60" r="44" fill="none" stroke="url(#ring-g)" strokeWidth="14" />
    </svg>
  );
}

/** Wireframe cube. */
export function Cube({ size = 90 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="shape" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
      <path d="M50 8 88 29v42L50 92 12 71V29z" />
      <path d="M12 29 50 50l38-21M50 50v42" />
      <path d="M31 18.5 69 39.5M69 18.5 31 39.5" opacity="0.35" />
    </svg>
  );
}

/** Plus sign. */
export function Plus({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" className="shape" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M14 3v22M3 14h22" />
    </svg>
  );
}

/** Small dot grid. */
export function Dots({ cols = 5, rows = 4 }: { cols?: number; rows?: number }) {
  const gap = 14;
  return (
    <svg width={cols * gap} height={rows * gap} className="shape">
      {Array.from({ length: cols * rows }).map((_, i) => (
        <circle key={i} cx={(i % cols) * gap + 3} cy={Math.floor(i / cols) * gap + 3} r="2" fill="currentColor" />
      ))}
    </svg>
  );
}

/** Wavy line. */
export function Squiggle({ width = 120 }: { width?: number }) {
  return (
    <svg width={width} height={width * 0.25} viewBox="0 0 120 30" className="shape" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M3 15c9-14 18-14 27 0s18 14 27 0 18-14 27 0 18 14 27 0" />
    </svg>
  );
}

/** Solid sphere with soft light. */
export function Sphere({ size = 70 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className="shape">
      <defs>
        <radialGradient id="sphere-g" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#7dfab3" />
          <stop offset="0.45" stopColor="#00b95a" />
          <stop offset="1" stopColor="#03331b" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill="url(#sphere-g)" />
    </svg>
  );
}

/** Rotating circular text badge with an icon in the middle. */
export function SpinBadge({ text, icon: Icon, href }: { text: string; icon: LucideIcon; href?: string }) {
  const content = (
    <>
      <svg viewBox="0 0 200 200" className="spin-text">
        <defs>
          <path id="spin-path" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
        </defs>
        <text>
          <textPath href="#spin-path" startOffset="0">{text}</textPath>
        </text>
      </svg>
      <span className="spin-icon">
        <Icon size={28} strokeWidth={2} />
      </span>
    </>
  );
  return href ? (
    <a className="spin-badge" href={href} aria-label="Start a project">
      {content}
    </a>
  ) : (
    <span className="spin-badge" aria-hidden="true">{content}</span>
  );
}
