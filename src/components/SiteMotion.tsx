'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';

export function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lowPower = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4;
    const lenis = !reduced && !lowPower ? new Lenis({ duration: 1.05, smoothWheel: true, touchMultiplier: 1.15 }) : null;
    let raf = 0;
    const tick = (time: number) => { lenis?.raf(time); raf = requestAnimationFrame(tick); };
    if (lenis) raf = requestAnimationFrame(tick);
    let cancelled = false;
    let revert = () => {};
    const cleanups: Array<() => void> = [];
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return;
      const gsap = gsapModule.default;
      gsap.registerPlugin(triggerModule.ScrollTrigger);
      const context = gsap.context(() => {
      const reduceMotion = reduced;
      if (reduceMotion) return;
      lenis?.on('scroll', triggerModule.ScrollTrigger.update);
      gsap.fromTo('#site-main', { autoAlpha: 0, y: 10 }, {
        autoAlpha: 1, y: 0, duration: .62, ease: 'power3.out', clearProps: 'all',
      });
      gsap.fromTo('main > section h1, main > section h2',
        { autoAlpha: 0, y: 28, rotateX: -5 },
        { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.8, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: 'main', start: 'top 82%', once: true } });
      gsap.utils.toArray<HTMLElement>('main .prestige-card').forEach((card, index) => {
        gsap.fromTo(card, { autoAlpha: 0, y: 36, rotateX: 3 }, {
          autoAlpha: 1, y: 0, rotateX: 0, duration: 0.72, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 92%', once: true },
        });
        const image = card.querySelector<HTMLElement>('img');
        if (image && index < 12) gsap.fromTo(image, { scale: 1.12, yPercent: 4 }, {
          scale: 1, yPercent: 0, duration: 1.05, ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 94%', once: true },
        });
        const handlePointerMove = (event: PointerEvent) => {
          if (window.innerWidth < 768) return;
          const rect = card.getBoundingClientRect();
          gsap.to(card, { rotateY: ((event.clientX - rect.left) / rect.width - 0.5) * 3,
            rotateX: -((event.clientY - rect.top) / rect.height - 0.5) * 3,
            transformPerspective: 900, duration: 0.35, overwrite: true });
        };
        const handlePointerLeave = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power2.out' });
        card.addEventListener('pointermove', handlePointerMove);
        card.addEventListener('pointerleave', handlePointerLeave);
        cleanups.push(() => {
          card.removeEventListener('pointermove', handlePointerMove);
          card.removeEventListener('pointerleave', handlePointerLeave);
        });
      });
      gsap.utils.toArray<HTMLElement>('.hero-grain').forEach((layer) => gsap.to(layer, {
        yPercent: 12, ease: 'none', scrollTrigger: { trigger: layer, start: 'top top', end: 'bottom top', scrub: 0.6 },
      }));
      });
      revert = () => context.revert();
    });
    return () => { cancelled = true; cancelAnimationFrame(raf); lenis?.destroy(); cleanups.forEach((cleanup) => cleanup()); revert(); };
  }, [pathname]);
  return <>{children}</>;
}
