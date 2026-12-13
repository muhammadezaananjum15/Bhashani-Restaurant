"use client";

import { useEffect, useRef } from "react";
import { FOOD_GALLERY } from "@/lib/gallery";

export default function GalleryRail() {
  const rail = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const paused = useRef(false);
  const hovering = useRef(false);
  const startX = useRef(0);
  const lastX = useRef(0);
  const momentum = useRef(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let previous = 0;
    const tick = (now: number) => {
      const node = rail.current;
      if (node && !dragging.current) {
        if (Math.abs(momentum.current) > 0.15) {
          node.scrollLeft += momentum.current;
          momentum.current *= 0.94;
        } else if (!paused.current && previous) {
          node.scrollLeft += Math.min(50, now - previous) * 0.045;
        }
        const half = node.scrollWidth / 2;
        if (half && node.scrollLeft >= half) node.scrollLeft -= half;
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="gallery-section bg-ink px-5 py-20 text-white md:px-14 md:py-28" aria-label="Bhashani food gallery">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-8 flex items-end justify-between gap-5">
          <div>
            <h2 className="display text-[clamp(2.4rem,5vw,4.8rem)]">
              Real food. <span className="text-gold">Fresh off the fire.</span>
            </h2>
          </div>
          <p className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white/50 sm:flex">
            <span className="gallery-pulse" /> Drag to explore
          </p>
        </div>
        <div
          ref={rail}
          className="gallery-rail"
          onMouseEnter={() => {
            hovering.current = true;
            paused.current = true;
          }}
          onMouseLeave={() => {
            hovering.current = false;
            paused.current = false;
          }}
          onPointerDown={(event) => {
            if (!rail.current || event.button > 0) return;
            dragging.current = true;
            paused.current = true;
            startX.current = event.clientX;
            lastX.current = event.clientX;
            momentum.current = 0;
            rail.current.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!dragging.current || !rail.current) return;
            const delta = event.clientX - lastX.current;
            rail.current.scrollLeft -= delta;
            momentum.current = Math.max(-18, Math.min(18, -delta));
            lastX.current = event.clientX;
          }}
          onPointerUp={(event) => {
            dragging.current = false;
            paused.current = hovering.current;
            const node = rail.current;
            if (node?.hasPointerCapture(event.pointerId)) node.releasePointerCapture(event.pointerId);
          }}
          onPointerCancel={() => {
            dragging.current = false;
            paused.current = hovering.current;
            momentum.current = 0;
          }}
        >
          {[...FOOD_GALLERY, ...FOOD_GALLERY].map((image, index) => (
            <figure className="gallery-card" key={`${image.src}-${index}`}>
              <img src={image.src} alt={image.label} loading={index < 10 ? "eager" : "lazy"} draggable={false} />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
