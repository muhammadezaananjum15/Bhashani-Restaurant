"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { categories, Item, kindOf, slugify } from "@/lib/menu";
import PhotoFrame from "@/components/PhotoFrame";
import AddButton from "@/components/AddButton";
import Mask from "@/components/Mask";

const price = (p: Item["p"], k: number) => (p === null ? "Ask" : Array.isArray(p) ? p[k] : p);
const toneOf = (t: string) => (t === "ink" ? "navy" : t);

export default function Menu() {
  const [id, setId] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === id)!;
  const [sel, setSel] = useState<Item>(cat.items[0]);

  useEffect(() => setSel(cat.items[0]), [cat]);
  useEffect(() => {
    const h = (e: Event) => setId((e as CustomEvent<string>).detail);
    window.addEventListener("pick-cat", h);
    return () => window.removeEventListener("pick-cat", h);
  }, []);

  const shown = sel.p === null ? "Ask us" : Array.isArray(sel.p) ? `Half Rs. ${sel.p[0]} · Full Rs. ${sel.p[1]}` : `Rs. ${sel.p}`;

  return (
    <section id="menu" className="bg-navy px-5 py-24 text-white md:px-14 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">
          <Mask>
            <span className="text-white/45">Hover a dish,</span>
          </Mask>
          <Mask delay={0.1}>see what’s coming.</Mask>
        </h2>

        <div role="tablist" className="mt-10 flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === id}
              onClick={() => setId(c.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                c.id === id
                  ? "bg-gold text-ink shadow-md"
                  : "bg-white/10 text-white/85 hover:bg-white/20 hover:text-white"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(340px,.85fr)_1.15fr] lg:gap-20">
          <div className="sticky top-24 z-10 self-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={sel.n}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <PhotoFrame
                  slug={slugify(sel.n)}
                  fallback={kindOf(cat.id, sel.n)}
                  label={sel.n}
                  tone={toneOf(cat.tone) === "navy" ? "royal" : toneOf(cat.tone)}
                  className="aspect-[16/10] w-full rounded-[24px] shadow-2xl lg:aspect-[4/5]"
                />
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <p className="display text-3xl text-white lg:text-4xl">{sel.n}</p>
                  <p className="whitespace-nowrap text-base font-bold text-gold">{shown}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={id}
              initial="h"
              animate="s"
              exit="x"
              variants={{ s: { transition: { staggerChildren: 0.025 } }, x: { opacity: 0, transition: { duration: 0.12 } } }}
            >
              {cat.items.map((it) => {
                const on = sel.n === it.n;
                return (
                  <motion.li
                    key={it.n}
                    onMouseEnter={() => setSel(it)}
                    onClick={() => setSel(it)}
                    variants={{ h: { opacity: 0, y: 12 }, s: { opacity: 1, y: 0 } }}
                    className={`flex cursor-pointer items-center gap-2 border-b border-white/10 px-2 py-4 text-[18px] transition-colors ${
                      on ? "text-gold" : "hover:text-gold/80"
                    }`}
                  >
                    <span className="font-medium">{it.n}</span>
                    <span className="leader" />
                    {cat.cols ? (
                      <span className="flex gap-2">
                        {[0, 1].map((k) => (
                          <AddButton
                            key={k}
                            dark
                            k={`${cat.id}:${it.n}:${cat.cols![k]}`}
                            name={`${it.n} (${cat.cols![k]})`}
                            price={price(it.p, k) as number}
                            label={`${cat.cols![k]} ${price(it.p, k)}`}
                          />
                        ))}
                      </span>
                    ) : it.p === null ? (
                      <span className="text-sm text-white/50">Ask us</span>
                    ) : (
                      <span className="flex items-center gap-3">
                        <span className="font-semibold tabular-nums">Rs. {price(it.p, 0)}</span>
                        <AddButton dark k={`${cat.id}:${it.n}`} name={it.n} price={it.p as number} label="+" />
                      </span>
                    )}
                  </motion.li>
                );
              })}
            </motion.ul>
          </AnimatePresence>
        </div>

        <p className="mt-12 text-xs uppercase tracking-widest text-white/45">
          All prices in PKR · Delivery charges according to area
        </p>
      </div>
    </section>
  );
}
