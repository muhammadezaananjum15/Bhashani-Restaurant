"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { categories, lowest } from "@/lib/menu";

export default function Dial() {
  const root = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const n = categories.length,
    step = 360 / n;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const chips = gsap.utils.toArray<HTMLElement>(".mk-chip");
      gsap.to(ring.current, {
        rotation: -(n - 1) * step,
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=" + n * 320,
          scrub: 0.6,
          pin: true,
          onUpdate: (s) => {
            setActive(Math.round(s.progress * (n - 1)));
            chips.forEach((c) => gsap.set(c, { rotation: (n - 1) * step * s.progress }));
          },
        },
      });
    }, root);
    return () => ctx.revert();
  }, [n, step]);

  const c = categories[active];
  const pick = () => {
    window.dispatchEvent(new CustomEvent("pick-cat", { detail: c.id }));
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={root} id="browse" className="relative h-screen overflow-hidden bg-paper">
      <img
        src="/images/banners/Menu-1.webp"
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-paper/50"
      />
      <div className="absolute inset-x-0 top-[18%] z-10 px-5 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="display text-[clamp(2.8rem,8vw,7rem)] text-ink">{c.name}</h2>
            <p className="mt-3 text-base text-ink/60">
              {c.items.length} dishes · starting from Rs. {lowest(c)}
            </p>
          </motion.div>
        </AnimatePresence>
        <button
          onClick={pick}
          className="mt-7 rounded-full bg-royal px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-red hover:shadow-lg"
        >
          Open in menu
        </button>
      </div>

      <div className="absolute left-1/2 top-[56%] aspect-square w-[max(150vw,980px)] max-w-[1600px] -translate-x-1/2">
        <div ref={ring} className="absolute inset-0">
          <svg viewBox="-500 -500 1000 1000" className="absolute inset-0 h-full w-full" aria-hidden>
            <circle r="480" fill="none" stroke="#161311" strokeOpacity=".16" />
            {Array.from({ length: 120 }).map((_, i) => (
              <line
                key={i}
                x1="0"
                y1={i % 10 === 0 ? -456 : -470}
                x2="0"
                y2="-480"
                stroke="#161311"
                strokeOpacity={i % 10 === 0 ? 0.45 : 0.2}
                transform={`rotate(${i * 3})`}
              />
            ))}
          </svg>
          {categories.map((k, i) => (
            <div
              key={k.id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${50 + 40 * Math.sin((i * step * Math.PI) / 180)}%`,
                top: `${50 - 40 * Math.cos((i * step * Math.PI) / 180)}%`,
              }}
            >
              <div
                className={`mk-chip h-4 w-4 rounded-full transition-all duration-300 ${
                  i === active ? "scale-150 bg-royal ring-4 ring-royal/25" : "bg-ink/25"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
