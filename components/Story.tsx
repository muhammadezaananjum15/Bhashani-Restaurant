"use client";
import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import PhotoFrame from "@/components/PhotoFrame";

const text =
  "Bhashani Pakwan Center is where Orangi Town comes for fast food and B.B.Q. Burgers stacked high, broast crisp to the bone, tikka and boti off the grill, karahi and handi by the pot, biryani by the plate. A big menu, a hot deal for every table, and one rule at every order.";

const shots = [
  ["chicken-biryani", "biryani", "Chicken Biryani", "red", "mt-0"],
  ["crispy-broast", "broast", "Crispy Broast", "gold", "md:mt-16"],
  ["chicken-karahi-full", "karahi", "Chicken Karahi", "navy", "md:mt-8"],
];

export default function Story() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".w",
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: { trigger: ".story-p", start: "top 80%", end: "bottom 55%", scrub: true },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-paper px-5 py-24 md:px-14 md:py-36">
      <div className="mx-auto max-w-[1500px]">
        <div className="max-w-4xl">
          <p className="story-p display text-[clamp(1.7rem,3.3vw,3rem)] leading-[1.18] text-ink">
            {text.split(" ").map((w, i) => (
              <span key={i} className="w inline-block pr-[.24em]">
                {w}
              </span>
            ))}
          </p>
          <p className="cond mt-8 text-[clamp(2.2rem,4.5vw,4rem)] text-royal">Come hungry, leave happy.</p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {shots.map(([s, f, l, t, m], i) => (
            <motion.div
              key={s}
              className={m}
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              whileInView={{ clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, delay: i * 0.12, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="group relative overflow-hidden rounded-[24px] shadow-lg">
                <PhotoFrame slug={s} fallback={f} label={l} tone={t} className="aspect-[4/5] w-full transition-transform duration-700 group-hover:scale-105" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-6">
                  <p className="display text-2xl text-white">{l}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
