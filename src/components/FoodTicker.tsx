'use client';

import { useEffect, useRef } from 'react';

const menuHighlights = ['Charcoal B.B.Q', 'Karahi & Handi', 'Crispy Broast', 'Karachi Biryani', 'Rolls & Parathas', 'Late-night cravings'];

export function FoodTicker() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let tween: { kill: () => void } | undefined;
    void import('gsap').then(({ default: gsap }) => {
      if (cancelled || !trackRef.current) return;
      tween = gsap.to(trackRef.current, { xPercent: -50, duration: 34, ease: 'none', repeat: -1 });
    });
    return () => { cancelled = true; tween?.kill(); };
  }, []);

  return (
    <div className="food-ticker" aria-label="Explore our charcoal barbecue, karahi, broast, biryani and rolls">
      <div className="food-ticker-track" ref={trackRef}>
        {[0, 1].map((copy) => (
          <div className="food-ticker-group" key={copy} aria-hidden={copy === 1}>
            {menuHighlights.map((item) => (
              <span className="food-ticker-item" key={item}>{item}<i aria-hidden="true">✳</i></span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
