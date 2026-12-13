"use client";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";

const links = [
  ["Browse", "#browse"],
  ["Popular", "#signature"],
  ["Menu", "#menu"],
  ["Deals", "#deals"],
  ["Visit", "#visit"],
];

const glass = "bg-white/85 ring-1 ring-ink/10 backdrop-blur-xl shadow-sm";

export default function Nav() {
  const { setOpen, count } = useCart();
  const [m, setM] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-8 z-50 flex items-center justify-between px-4 py-3.5 md:px-12">
        <a
          href="#top"
          aria-label="Bhashani Restaurant home"
          className={`flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-5 transition-shadow hover:shadow-md ${glass}`}
        >
          <Image src="/logo.png" alt="Bhashani" width={36} height={36} className="rounded-full object-cover" priority />
          <span className="text-[15px] font-bold tracking-tight text-ink">Bhashani</span>
        </a>

        <nav className={`hidden items-center gap-1 rounded-full p-1.5 text-[14px] font-medium md:flex ${glass}`}>
          {links.map(([l, h]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2 text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink">
              {l}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setOpen(true)}
            className="rounded-full bg-royal px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-red hover:shadow-md"
          >
            Order ({count})
          </button>
          <button
            onClick={() => setM(!m)}
            aria-label="Menu"
            className={`grid h-10 w-10 place-items-center rounded-full md:hidden ${glass}`}
          >
            <span className="text-xl leading-none">{m ? "×" : "≡"}</span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {m && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-3 bg-paper px-8 pt-24"
          >
            {links.map(([l, h], i) => (
              <motion.a
                key={h}
                href={h}
                onClick={() => setM(false)}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 * i }}
                className="display text-[3.1rem] text-ink hover:text-royal"
              >
                {l}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
