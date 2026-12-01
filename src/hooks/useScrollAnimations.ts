import { useEffect } from 'react';
import type { RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

/** Smooth scroll & below-fold scroll reveals keyed to active route path. */
export const useScrollAnimations = (
  rootRef: RefObject<HTMLDivElement | null>,
  pathname: string,
) => {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion || !rootRef.current) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const introStatement = rootRef.current?.querySelector('.intro-statement');
      const introWords = gsap.utils.toArray<HTMLElement>('.intro-word');
      if (introStatement && introWords.length > 0) {
        gsap.to(introWords, {
          color: '#131313',
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: {
            trigger: introStatement,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.4,
          },
        });
      }

      const revealBlocks = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      const viewportLimit = window.innerHeight * 0.94;
      revealBlocks.forEach((el) => {
        if (el.getBoundingClientRect().top <= viewportLimit) {
          return;
        }
        gsap.set(el, { y: 20, opacity: 0 });
        gsap.to(el, {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, rootRef);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [rootRef, pathname]);
};
