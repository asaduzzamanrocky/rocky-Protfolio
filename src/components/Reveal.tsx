import React, { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealTextProps = {
  /** One entry per visual line. */
  lines: string[];
  /** Animate each letter, or each line as one block. */
  by?: 'letter' | 'line';
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  /** Seconds before the first unit starts. */
  delay?: number;
  /** Play on mount (hero) instead of when scrolled into view. */
  immediate?: boolean;
};

/**
 * Splits text into clipped lines and slides each letter or line up into view.
 * Screen readers get the plain text through aria-label.
 */
export function RevealText({ lines, by = 'line', as = 'h2', className, delay = 0, immediate = false }: RevealTextProps) {
  const reduce = useReducedMotion();
  const Tag = as as React.ElementType;
  const label = lines.join(' ');
  // Observe the whole heading: the units start clipped by their line, so they never intersect themselves.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const show = immediate || inView;

  if (reduce) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className="reveal-line">{line}</span>
        ))}
      </Tag>
    );
  }

  const letterStagger = 0.05;
  const lineStagger = by === 'letter' ? 0.24 : 0.09;

  return (
    <Tag ref={ref} className={className} aria-label={label}>
      {lines.map((line, li) => (
        <span key={li} className="reveal-line" aria-hidden="true">
          {by === 'letter' ? (
            Array.from(line).map((ch, ci) => (
              <motion.span
                key={ci}
                className="reveal-unit"
                initial={{ y: '100%', opacity: 0 }}
                animate={show ? { y: '0%', opacity: 1 } : undefined}
                transition={{ duration: 0.9, ease: EASE, delay: delay + li * lineStagger + ci * letterStagger }}
              >
                {ch === ' ' ? ' ' : ch}
              </motion.span>
            ))
          ) : (
            <motion.span
              className="reveal-unit"
              initial={{ y: '110%', opacity: 0 }}
              animate={show ? { y: '0%', opacity: 1 } : undefined}
              transition={{ duration: 0.85, ease: EASE, delay: delay + li * lineStagger }}
            >
              {line}
            </motion.span>
          )}
        </span>
      ))}
    </Tag>
  );
}

type FadeUpProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'p' | 'ul' | 'dl';
  immediate?: boolean;
};

/** Fades and slides a block up once, when it first enters the viewport. */
export function FadeUp({ children, className, delay = 0, y = 24, as = 'div', immediate = false }: FadeUpProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  if (reduce) {
    const Plain = as as React.ElementType;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '0px 0px -8% 0px' } })}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}
