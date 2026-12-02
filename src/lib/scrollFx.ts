import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-driven effects for the whole page.
 * Everything is set up inside gsap.matchMedia so it is skipped for
 * reduced-motion visitors and cleaned up (reverted) on unmount.
 */
export function initScrollFx(): () => void {
  const mm = gsap.matchMedia();

  mm.add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 1100px)',
    },
    (ctx) => {
      const { motion, desktop } = ctx.conditions as { motion: boolean; desktop: boolean };

      /* ---------- Stats: count up (runs for everyone, instant when reduced) ---------- */
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? '';
        if (!motion) {
          el.textContent = `${target}${suffix}`;
          return;
        }
        const state = { v: 0 };
        el.textContent = `0${suffix}`;
        gsap.to(state, {
          v: target,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(state.v)}${suffix}`;
          },
        });
      });

      if (!motion) return;

      /* ---------- Hero: 3D tilt + depth parallax as it scrolls away ---------- */
      const hero = document.querySelector<HTMLElement>('.hero');
      if (hero) {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        tl.to('.hero-name', { transformPerspective: 900, rotateX: 38, yPercent: 22, scale: 0.92, opacity: 0.25, transformOrigin: '50% 100%' }, 0)
          .to('.hero-portrait-wrap', { yPercent: -10, scale: 1.12, transformOrigin: '50% 100%' }, 0)
          .to('.hero-top', { y: -120, opacity: 0 }, 0)
          .to('.hero-fade', { height: '55svh' }, 0);
      }

      /* ---------- Marquee: speed and lean follow scroll velocity ---------- */
      const track = document.querySelector<HTMLElement>('.marquee-track');
      if (track) {
        track.style.animation = 'none';
        const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: 'none', repeat: -1 });
        const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });
        let direction = 1;
        const settle = gsap.delayedCall(0.25, () => {
          gsap.to(loop, { timeScale: direction, duration: 1, overwrite: true });
          skewTo(0);
        }).pause();
        ScrollTrigger.create({
          trigger: '.marquee',
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const v = self.getVelocity();
            if (self.direction !== direction) direction = self.direction;
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 400);
            gsap.to(loop, { timeScale: boost * direction, duration: 0.3, overwrite: true });
            skewTo(gsap.utils.clamp(-12, 12, -v / 250));
            settle.restart(true);
          },
        });
      }

      /* ---------- Process: pin and light up the steps one by one ---------- */
      const process = document.querySelector<HTMLElement>('.process');
      const steps = gsap.utils.toArray<HTMLElement>('.process-step');
      if (process && steps.length) {
        if (desktop) {
          gsap.set(steps, { opacity: 0.28 });
          const tl = gsap.timeline({
            scrollTrigger: { trigger: process, start: 'center center', end: '+=140%', scrub: 0.5, pin: true },
          });
          tl.fromTo('.process-bar span', { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: steps.length }, 0);
          steps.forEach((step, i) => {
            tl.to(step, { opacity: 1, duration: 0.4 }, i + 0.1);
          });
        } else {
          gsap.fromTo('.process-bar span', { scaleX: 0 }, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: process, start: 'top 75%', end: 'bottom 60%', scrub: 0.5 },
          });
        }
      }

      /* ---------- Experience: timeline line draws as you scroll ---------- */
      if (document.querySelector('.xp-progress')) {
        gsap.fromTo('.xp-progress span', { scaleY: 0 }, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.xp-list', start: 'top 70%', end: 'bottom 70%', scrub: 0.4 },
        });
      }

      /* ---------- Big band: slides sideways with scroll ---------- */
      gsap.utils.toArray<HTMLElement>('.scroll-band-line').forEach((line, i) => {
        gsap.fromTo(line, { xPercent: i % 2 ? -30 : 5 }, {
          xPercent: i % 2 ? 5 : -30,
          ease: 'none',
          scrollTrigger: { trigger: line, start: 'top bottom', end: 'bottom top', scrub: 0.5 },
        });
      });

      /* ---------- Floating objects ---------- */
      let removeMove = () => {};
      const floaters = gsap.utils.toArray<HTMLElement>('.floater');
      floaters.forEach((el) => {
        const depth = Number(el.dataset.depth || 1);
        // idle bob
        const isChip = !!el.querySelector('.chip');
        gsap.to(el.querySelector('.floater-i'), {
          y: gsap.utils.random(-16, 16),
          x: gsap.utils.random(-8, 8),
          rotation: isChip ? gsap.utils.random(-3, 3) : gsap.utils.random(-14, 14),
          duration: gsap.utils.random(3, 5.5),
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: gsap.utils.random(0, 2),
        });
        // scroll parallax: deeper objects travel further
        const section = el.closest('section') ?? el.parentElement!;
        gsap.fromTo(el, { y: 60 * depth }, {
          y: -140 * depth,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        });
      });

      // Hero: objects follow the mouse at their own depth (desktop only)
      const heroEl = document.querySelector<HTMLElement>('.hero');
      if (desktop && heroEl) {
        const movers = gsap.utils.toArray<HTMLElement>('.hero .floater').map((el) => {
          const depth = Number(el.dataset.depth || 1);
          const m = el.querySelector<HTMLElement>('.floater-m')!;
          return {
            depth,
            x: gsap.quickTo(m, 'x', { duration: 0.9, ease: 'power3.out' }),
            y: gsap.quickTo(m, 'y', { duration: 0.9, ease: 'power3.out' }),
          };
        });
        const onMove = (e: MouseEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((mv) => {
            mv.x(nx * 50 * mv.depth);
            mv.y(ny * 36 * mv.depth);
          });
        };
        heroEl.addEventListener('mousemove', onMove);
        removeMove = () => heroEl.removeEventListener('mousemove', onMove);
      }

      /* ---------- Section headings: gentle depth drift ---------- */
      gsap.utils.toArray<HTMLElement>('.heading, .contact-heading').forEach((h) => {
        gsap.fromTo(h, { yPercent: 12 }, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: { trigger: h, start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });

      // Recalculate once fonts and images have settled.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh);
      document.fonts?.ready.then(refresh);
      return () => {
        window.removeEventListener('load', refresh);
        removeMove();
      };
    }
  );

  return () => mm.revert();
}

export { gsap, ScrollTrigger };
