"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ADDRESS, PHONE, WHATSAPP } from "@/lib/menu";
import Mask from "@/components/Mask";

const q = encodeURIComponent("Akbar Shaheed Chowk, Sector 14/A, Orangi Town, Karachi");
const rows = [
  ["WhatsApp", "Send your order directly", WHATSAPP],
  ["Phone", PHONE, `tel:${PHONE.replace(/\s/g, "")}`],
  ["Directions", "Open in Google Maps", `https://www.google.com/maps/search/?api=1&query=${q}`],
];

export default function Visit() {
  return (
    <>
      <section id="visit" className="bg-paper px-5 py-24 md:px-14 md:py-32">
        <div className="mx-auto grid max-w-[1500px] gap-14 lg:grid-cols-2">
          <div>
            <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)] text-ink">
              <Mask>
                <span className="text-ink/40">Find us at</span>
              </Mask>
              <Mask delay={0.1}>Akbar Shaheed Chowk.</Mask>
            </h2>
            <p className="mt-6 max-w-md text-[18px] text-ink/70">{ADDRESS}</p>

            <div className="mt-10 border-t border-ink/15">
              {rows.map(([t, d, h], i) => (
                <motion.a
                  key={t}
                  href={h}
                  target={h.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="group flex items-center justify-between border-b border-ink/15 py-6 transition-colors hover:text-royal"
                >
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-ink/50">{t}</span>
                    <span className="display text-3xl text-ink group-hover:text-royal">{d}</span>
                  </span>
                  <span className="text-3xl transition-transform duration-300 group-hover:translate-x-2">→</span>
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs font-medium uppercase tracking-widest text-ink/50">
              Delivery charges according to area
            </p>
          </div>

          <div className="overflow-hidden rounded-[24px] shadow-lg ring-1 ring-ink/10">
            <iframe
              title="Bhashani Restaurant on Google Maps"
              src={`https://maps.google.com/maps?q=${q}&z=15&output=embed`}
              className="h-[440px] w-full lg:h-full lg:min-h-[520px]"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <footer className="overflow-hidden bg-navy px-5 pt-20 text-white md:px-14">
        <div className="mx-auto grid max-w-[1500px] gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex items-start gap-4">
            <Image src="/logo.png" alt="Bhashani" width={68} height={68} className="rounded-full" />
            <div>
              <p className="display text-3xl">Bhashani Restaurant</p>
              <p className="urdu text-xl text-gold">بھاشانی پکوان سینٹر</p>
              <p className="mt-2 max-w-xs text-sm text-white/60">{ADDRESS}</p>
            </div>
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">Explore</p>
            {[
              ["Menu", "#menu"],
              ["Hot deals", "#deals"],
              ["Visit", "#visit"],
            ].map(([l, h]) => (
              <a key={h} href={h} className="block py-1.5 text-white/80 transition-colors hover:text-gold">
                {l}
              </a>
            ))}
          </div>
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">Order</p>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="block py-1.5 text-white/80 transition-colors hover:text-gold">
              WhatsApp
            </a>
            <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="block py-1.5 text-white/80 transition-colors hover:text-gold">
              {PHONE}
            </a>
          </div>
        </div>

        <p className="cond select-none whitespace-nowrap py-6 text-[clamp(5rem,23vw,22rem)] leading-[.82] text-royal/90">
          Bhashani
        </p>
        <p className="pb-8 text-xs uppercase tracking-widest text-white/40">
          © {new Date().getFullYear()} Bhashani Restaurant · Pakwan Center · Come hungry, leave happy
        </p>
      </footer>
    </>
  );
}
