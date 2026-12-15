'use client';

import { useEffect } from 'react';

export function MotionProvider() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let lenis: any;
    let ScrollTrigger: any;
    let cleanup = () => {};

    (async () => {
      const gsapMod = await import('gsap');
      const stMod = await import('gsap/ScrollTrigger');
      const Lenis = (await import('lenis')).default;
      const gsap = gsapMod.default;
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      const seenWords = new WeakSet<Element>();
      const seenCards = new WeakSet<Element>();
      const seenParallax = new WeakSet<Element>();

      function scan() {
        let added = false;

        document.querySelectorAll('[data-words]').forEach((el) => {
          if (seenWords.has(el)) return;
          seenWords.add(el);
          added = true;
          const spans = el.querySelectorAll('.wi');
          gsap.set(spans, { yPercent: 110, opacity: 0 });
          ScrollTrigger.create({
            trigger: el,
            start: 'top 92%',
            once: true,
            onEnter: () => gsap.to(spans, { yPercent: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.045 }),
          });
        });

        document.querySelectorAll('[data-card]').forEach((el) => {
          if (seenCards.has(el)) return;
          seenCards.add(el);
          added = true;
          gsap.set(el, { y: 26, opacity: 0 });
          ScrollTrigger.create({
            trigger: el,
            start: 'top 94%',
            once: true,
            onEnter: () => gsap.to(el, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }),
          });
        });

        document.querySelectorAll('[data-parallax]').forEach((el) => {
          if (seenParallax.has(el)) return;
          seenParallax.add(el);
          added = true;
          const speed = parseFloat(el.getAttribute('data-parallax') || '0.3');
          gsap.to(el, {
            yPercent: 24 * speed,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
          });
        });

        return added;
      }

      scan();

      let raf = 0;
      const observer = new MutationObserver(() => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          if (scan()) ScrollTrigger.refresh();
        });
      });
      observer.observe(document.body, { childList: true, subtree: true });

      cleanup = () => {
        observer.disconnect();
        gsap.ticker.remove(tick);
        lenis.destroy();
        ScrollTrigger.getAll().forEach((t: any) => t.kill());
      };
    })();

    return () => cleanup();
  }, []);

  return null;
}
