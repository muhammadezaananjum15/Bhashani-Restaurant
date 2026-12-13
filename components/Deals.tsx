"use client";
import { motion } from "framer-motion";
import { deals } from "@/lib/menu";
import PhotoFrame from "@/components/PhotoFrame";
import AddButton from "@/components/AddButton";
import Mask from "@/components/Mask";

const strip = "HOT DEAL  ✦  ";

export default function Deals() {
  return (
    <section id="deals" className="bg-royal text-white">
      <div className="cond overflow-hidden bg-navy py-3 text-xl tracking-wider text-gold">
        <div className="flex w-max animate-[marquee_30s_linear_infinite] whitespace-nowrap">
          {[0, 1].map((i) => (
            <span key={i} className="pr-4">
              {strip.repeat(14)}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1500px] px-5 py-24 md:px-14 md:py-32">
        <h2 className="display text-[clamp(2.4rem,5.4vw,4.8rem)]">
          <Mask>Feed the whole table,</Mask>
          <Mask delay={0.1}>
            <span className="text-gold">one deal at a time.</span>
          </Mask>
        </h2>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {deals.map((d, i) => (
            <motion.article
              key={d.no}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.08 }}
              className="flex flex-col rounded-[24px] bg-paper p-5 text-ink shadow-xl"
            >
              <PhotoFrame slug={`deal-${d.no}`} fallback="deal" label={`Deal ${d.no}`} tone="navy" className="aspect-[16/10] w-full rounded-[16px]" />

              <div className="flex items-baseline justify-between px-1 pt-5">
                <h3 className="text-sm font-bold uppercase tracking-widest text-royal">Deal {d.no}</h3>
                <span className="display text-4xl text-ink">Rs. {d.price}</span>
              </div>

              <ul className="mt-4 flex-1 space-y-2 px-1 pb-6 text-[15px] text-ink/75">
                {d.items.map((x) => (
                  <li key={x} className="flex items-center gap-2.5 border-b border-ink/10 pb-2">
                    <span className="font-bold text-red">✓</span>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <AddButton wide k={`deal-${d.no}`} name={`Hot Deal ${d.no}`} price={d.price} label="Add deal to cart" />
            </motion.article>
          ))}

          <motion.a
            href="#menu"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex min-h-[320px] flex-col justify-between rounded-[24px] bg-navy p-8 text-white shadow-xl transition-colors hover:bg-ink"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">Build your own</span>
            <span className="display text-4xl">Not a deal person? Pick anything from the full menu →</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
