'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Flame, UtensilsCrossed } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO } from '@/data/menuData';
import { HeroSceneGate } from '@/components/HeroSceneGate';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroCollageItems = MENU_ITEMS.filter((item) =>
    ['bbq-beef-bihari-boti', 'bbq-malai-tikka', 'ff-zinger-burger'].includes(item.id),
  );

  useEffect(() => {
    let cancelled = false;
    let revert = () => {};
    const cleanups: Array<() => void> = [];
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([gsapModule, triggerModule]) => {
      if (cancelled) return;
      const gsap = gsapModule.default;
      gsap.registerPlugin(triggerModule.ScrollTrigger);
      const context = gsap.context(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const titleLines = sectionRef.current?.querySelectorAll('.hero-title-mask > span');
      if (titleLines?.length) gsap.fromTo(titleLines,
        { yPercent: 112, rotateX: 8, transformOrigin: 'left bottom' },
        { yPercent: 0, rotateX: 0, duration: 1, stagger: 0.13, ease: 'power4.out', delay: 0.12 });
      const copyParts = sectionRef.current?.querySelectorAll('.hero-eyebrow, .hero-urdu, .hero-description, .hero-actions, .hero-proof');
      if (copyParts?.length) gsap.from(copyParts, {
        autoAlpha: 0, y: 18, duration: 0.65, stagger: 0.075, delay: 0.26, ease: 'power3.out', clearProps: 'all',
      });
      const foodFrame = sectionRef.current?.querySelector('.hero-food-frame');
      if (foodFrame) gsap.fromTo(foodFrame,
        { autoAlpha: 0, scale: 0.9, y: 22, rotateX: 9, rotateY: -17 },
        { autoAlpha: 1, scale: 1, y: 0, rotateX: 5, rotateY: -8, rotateZ: -5, duration: 1.2, delay: 0.16, ease: 'power3.out' });
      const foodTiles = sectionRef.current?.querySelectorAll('.hero-food-tile');
      if (foodTiles?.length) gsap.fromTo(foodTiles,
        { autoAlpha: 0, y: 28, scale: .82, rotateZ: 8 },
        { autoAlpha: 1, y: 0, scale: 1, rotateZ: 0, duration: .85, stagger: .12, delay: .48, ease: 'back.out(1.4)' });
        gsap.to('.hero-artwork', {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom top', scrub: 0.8 },
        });
        const finePointer = window.matchMedia('(pointer: fine)').matches;
        const device = navigator as Navigator & { deviceMemory?: number };
        const capable = navigator.hardwareConcurrency > 4 && (device.deviceMemory ?? 8) > 4;
        if (finePointer && capable) {
          const artwork = sectionRef.current?.querySelector<HTMLElement>('.hero-artwork');
          const food = artwork?.querySelector<HTMLElement>('.hero-food-frame');
          if (artwork && food) {
            const moveFood = (event: PointerEvent) => {
              const bounds = artwork.getBoundingClientRect();
              const x = (event.clientX - bounds.left) / bounds.width - 0.5;
              const y = (event.clientY - bounds.top) / bounds.height - 0.5;
              gsap.to(food, { rotateX: 5 - y * 5, rotateY: -8 + x * 7, duration: 0.55, ease: 'power3.out', overwrite: true });
            };
            const resetFood = () => gsap.to(food, { rotateX: 5, rotateY: -8, duration: 0.65, ease: 'power3.out', overwrite: true });
            artwork.addEventListener('pointermove', moveFood);
            artwork.addEventListener('pointerleave', resetFood);
            cleanups.push(() => {
              artwork.removeEventListener('pointermove', moveFood);
              artwork.removeEventListener('pointerleave', resetFood);
            });
          }
          sectionRef.current?.querySelectorAll<HTMLElement>('.hero-button').forEach((button) => {
            const moveButton = (event: PointerEvent) => {
              const bounds = button.getBoundingClientRect();
              gsap.to(button, {
                x: ((event.clientX - bounds.left) / bounds.width - 0.5) * 5,
                y: ((event.clientY - bounds.top) / bounds.height - 0.5) * 4,
                duration: 0.25,
                overwrite: true,
              });
            };
            const resetButton = () => gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: 'power2.out', overwrite: true });
            button.addEventListener('pointermove', moveButton);
            button.addEventListener('pointerleave', resetButton);
            cleanups.push(() => {
              button.removeEventListener('pointermove', moveButton);
              button.removeEventListener('pointerleave', resetButton);
            });
          });
        }
      }, sectionRef);
      revert = () => context.revert();
    });
    return () => { cancelled = true; cleanups.forEach((cleanup) => cleanup()); revert(); };
  }, []);

  return (
    <section ref={sectionRef} className="restaurant-hero" aria-labelledby="hero-title">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="hero-layout container-custom">
        <div className="hero-copy">
          <p className="hero-eyebrow"><span /> Charcoal fire. Karachi soul.</p>
          <p className="hero-urdu urdu-text" lang="ur" dir="rtl">{RESTAURANT_INFO.urduName}</p>
          <h1 id="hero-title">
            <span className="hero-title-mask"><span>Made over fire.</span></span>
            <span className="hero-title-mask hero-title-accent"><span>Made to be shared.</span></span>
          </h1>
          <p className="hero-description">
            From live charcoal-grilled Bihari Boti and Malai Tikka to crisp broast, handi, karahi and loaded zinger burgers. Made fresh every evening in Orangi Town.
          </p>
          <div className="hero-actions">
            <Link href="/menu" className="hero-button hero-button-primary"><UtensilsCrossed size={17} /> Explore the menu <ArrowRight size={16} /></Link>
            <Link href="/deals" className="hero-button hero-button-secondary"><Flame size={17} /> See today’s deals</Link>
          </div>
          <div className="hero-proof" aria-label="Restaurant highlights">
            <span><b>100%</b> fresh halal</span><i aria-hidden="true" /><span><b>Live</b> charcoal fire</span><i aria-hidden="true" /><span><b>4 PM–3 AM</b> daily</span><i aria-hidden="true" /><span><b>5★</b> guest rated</span>
          </div>
        </div>

        <figure className="hero-artwork" aria-label="A signature restaurant dish">
          <div className="hero-art-halo" aria-hidden="true" />
          <div className="hero-food-frame">
            <Image
              src="/images/items/biryani.jpg"
              alt="Karachi-style chicken biryani with aromatic basmati rice"
              width={720}
              height={720}
              priority
              sizes="(max-width: 760px) 86vw, (max-width: 1200px) 48vw, 600px"
              className="hero-food-image"
            />
          </div>
          <div className="hero-food-collage" aria-hidden="true">
            {heroCollageItems.map((item, index) => (
              <div className={`hero-food-tile hero-food-tile-${index + 1}`} key={item.id}>
                <Image src={item.image} alt="" fill sizes="(max-width: 680px) 28vw, 190px" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
          <HeroSceneGate />
          <figcaption className="hero-dish-caption"><span>From the Bhashani kitchen</span><b>Karachi biryani</b></figcaption>
          <span className="hero-art-index" aria-hidden="true">01 / SIGNATURE</span>
        </figure>
      </div>
      <div className="hero-bottom container-custom"><span>Orangi Town · Karachi</span><a href={`tel:${RESTAURANT_INFO.phoneClean}`}>{RESTAURANT_INFO.phone}</a></div>
    </section>
  );
};
