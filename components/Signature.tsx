"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { signature, slugify } from "@/lib/menu";
import PhotoFrame from "@/components/PhotoFrame";
import AddButton from "@/components/AddButton";
import Mask from "@/components/Mask";

export default function Signature() {
  const [a, setA] = useState(0);
  return (
    <section id="signature" className="bg-paper px-5 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)] text-ink">
          <Mask>
            <span className="text-ink/40">Six plates</span>
          </Mask>
          <Mask delay={0.1}>to start with.</Mask>
        </h2>

        <div className="mt-14 flex h-[680px] flex-col gap-3 md:h-[580px] md:flex-row">
          {signature.map((s, i) => {
            const on = a === i;
            return (
              <motion.div
                key={s.name}
                data-cursor={on ? "" : "View"}
                onMouseEnter={() => setA(i)}
                onClick={() => setA(i)}
                layout
                style={{ flexGrow: on ? 7 : 1 }}
                transition={{ type: "spring", stiffness: 130, damping: 24 }}
                className="relative min-h-0 min-w-0 basis-0 cursor-pointer overflow-hidden rounded-[24px] shadow-md md:basis-[64px]"
              >
                <PhotoFrame slug={slugify(s.name)} fallback={s.kind} label={s.name} tone={s.tone} className="absolute inset-0 h-full w-full" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                {!on && (
                  <span className="cond absolute bottom-4 left-4 whitespace-nowrap text-2xl text-white md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:[writing-mode:vertical-rl] md:rotate-180">
                    {s.name}
                  </span>
                )}

                {on && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="absolute inset-x-3 bottom-3 rounded-2xl bg-ink/85 p-5 text-white backdrop-blur-md md:inset-x-5 md:bottom-5 md:max-w-md md:p-6"
                  >
                    <h3 className="display text-3xl md:text-4xl">{s.name}</h3>
                    <p className="mt-2 text-sm text-white/75">{s.desc}</p>
                    <div className="mt-5 flex items-center justify-between gap-3">
                      <span className="text-lg font-bold text-gold">Rs. {s.price}</span>
                      <AddButton dark k={s.key} name={s.name} price={s.price} label="Add to cart" />
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
