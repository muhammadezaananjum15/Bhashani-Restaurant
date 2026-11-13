'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

const HeroThreeScene = dynamic(() => import('@/components/HeroThreeScene'), { ssr: false });

export function HeroSceneGate() {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const device = navigator as Navigator & { deviceMemory?: number };
    const lowPower = (device.deviceMemory !== undefined && device.deviceMemory <= 4)
      || (navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 4);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (lowPower || reducedMotion || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEnabled(true);
        observer.disconnect();
      }
    }, { rootMargin: '180px' });
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={host} className="hero-webgl" aria-hidden="true">{enabled && <HeroThreeScene />}</div>;
}
