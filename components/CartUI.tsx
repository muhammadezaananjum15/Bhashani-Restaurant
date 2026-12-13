"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/lib/cart";

export default function CartUI() {
  const { lines, count, total, open, setOpen, add, dec, remove, clear, toast, checkout } = useCart();
  const [f, setF] = useState({ name: "", phone: "", address: "", notes: "" });
  const ok = lines.length > 0 && f.name.trim() && f.address.trim();
  const inp = "w-full rounded-2xl bg-ink/5 px-4 py-3 outline-none ring-royal/40 transition focus:ring-2";
  return (
    <>
      <motion.button key={count} initial={{ scale: 1 }} animate={{ scale: [1, 1.25, 1] }} onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}
        className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-full bg-ink px-5 py-3.5 font-semibold text-white shadow-2xl transition hover:bg-royal">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 4h2l2.4 11h10.2L20 7H6.2" /><circle cx="9" cy="19.5" r="1.4" /><circle cx="17" cy="19.5" r="1.4" /></svg>
        Cart <span className="grid min-w-6 place-items-center rounded-full bg-red px-1.5 text-sm">{count}</span>
      </motion.button>

      <AnimatePresence>{toast && (
        <motion.div initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} className="fixed bottom-5 left-5 z-[60] rounded-full bg-white px-5 py-3 text-sm font-semibold shadow-2xl ring-1 ring-black/5">✓ {toast}</motion.div>)}
      </AnimatePresence>

      <AnimatePresence>{open && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-[70] bg-ink/50 backdrop-blur-sm" />
          <motion.aside role="dialog" aria-label="Your cart" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 220, damping: 30 }}
            className="fixed inset-y-0 right-0 z-[80] flex w-full max-w-md flex-col bg-paper shadow-2xl" data-lenis-prevent>
            <div className="flex items-center justify-between p-6"><h2 className="display text-3xl font-semibold">Your order</h2>
              <button onClick={() => setOpen(false)} aria-label="Close cart" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5 text-xl hover:bg-ink/10">×</button></div>
            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? <p className="py-16 text-center text-ink/60">Your tray is empty. Add some zingers, we won’t tell anyone.</p> : (
                <ul className="divide-y divide-ink/10">
                  <AnimatePresence initial={false}>{lines.map((l) => (
                    <motion.li key={l.key} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                      <div className="flex items-center gap-3 py-4">
                        <div className="min-w-0 flex-1"><p className="truncate font-semibold">{l.name}</p><p className="text-sm text-ink/60">Rs. {l.price} each</p></div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-1.5 py-1 text-white">
                          <button onClick={() => dec(l.key)} aria-label="Remove one" className="grid h-6 w-6 place-items-center rounded-full bg-white/15">−</button>
                          <span className="w-4 text-center text-sm font-bold">{l.qty}</span>
                          <button onClick={() => add({ key: l.key, name: l.name, price: l.price })} aria-label="Add one more" className="grid h-6 w-6 place-items-center rounded-full bg-white/15">+</button></span>
                        <span className="w-20 text-right font-bold tabular-nums">Rs. {l.qty * l.price}</span>
                        <button onClick={() => remove(l.key)} aria-label={`Remove ${l.name}`} className="text-ink/40 hover:text-red">✕</button>
                      </div></motion.li>))}</AnimatePresence>
                </ul>)}
              {lines.length > 0 && (
                <div className="space-y-3 py-6">
                  <input className={inp} placeholder="Your name *" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                  <input className={inp} placeholder="Phone number" inputMode="tel" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
                  <textarea className={inp} rows={2} placeholder="Delivery address *" value={f.address} onChange={(e) => setF({ ...f, address: e.target.value })} />
                  <input className={inp} placeholder="Notes (spice level, no onion…)" value={f.notes} onChange={(e) => setF({ ...f, notes: e.target.value })} />
                </div>)}
            </div>
            <div className="border-t border-ink/10 p-6">
              <div className="mb-1 flex justify-between text-lg"><span>Subtotal</span><span className="display text-2xl font-bold">Rs. {total}</span></div>
              <p className="mb-4 text-sm text-ink/60">Delivery charges are added according to your area.</p>
              <button disabled={!ok} onClick={() => checkout(f)} className="w-full rounded-full bg-[#1FA855] py-4 text-lg font-bold text-white transition enabled:hover:-translate-y-0.5 enabled:hover:bg-[#188a45] disabled:cursor-not-allowed disabled:opacity-40">Send order on WhatsApp</button>
              {lines.length > 0 && <button onClick={clear} className="mt-3 w-full text-sm text-ink/50 hover:text-red">Clear cart</button>}
            </div>
          </motion.aside></>)}
      </AnimatePresence>
    </>
  );
}

