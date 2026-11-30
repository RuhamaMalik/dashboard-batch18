import { useEffect } from 'react';
import gsap from 'gsap';

/**
 * Runs a staggered GSAP entrance animation on elements matching `selector`
 * inside `containerRef` using `gsap.context()` for strict cleanup.
 * Respects `prefers-reduced-motion` and only animates transform + opacity.
 */
export function useGsapStagger(containerRef, selector, dependencies = [], options = {}) {
  const { y = 14, duration = 0.42, stagger = 0.05, delay = 0 } = options;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = container.querySelectorAll(selector);
      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          stagger,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, containerRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
