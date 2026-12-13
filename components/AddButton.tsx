"use client";
import { useState } from "react";
import { useCart } from "@/lib/cart";

export default function AddButton({ k, name, price, label, dark = false, wide = false }: { k: string; name: string; price: number; label?: string; dark?: boolean; wide?: boolean }) {
  const { qty, add, dec } = useCart();
  const q = qty(k);
  const [just, setJust] = useState(false);
  const flash = () => { setJust(true); setTimeout(() => setJust(false), 900); };
  const w = wide ? "w-full justify-center " : "";
  const base = dark ? "bg-white/10 text-white hover:bg-white/20" : "bg-ink text-white hover:bg-royal";
  if (just) return <span className={`${w}inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1FA855] px-4 py-1.5 text-sm font-semibold text-white`}>Added ✓</span>;
  if (!q) return (
    <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); add({ key: k, name, price }); flash(); }} aria-label={`Add ${name} to cart`}
      className={`${w}shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold transition active:scale-95 ${dark ? "bg-gold text-ink hover:bg-white" : base}`}>{label ?? "Add"}</button>
  );
  return (
    <span className={`${w}inline-flex shrink-0 items-center justify-between gap-2 rounded-full px-1.5 py-1 ${dark ? "bg-gold text-ink" : "bg-ink text-white"}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}>
      <button onClick={() => dec(k)} aria-label="Remove one" className="grid h-6 w-6 place-items-center rounded-full bg-black/15 text-base leading-none">−</button>
      <span className="w-4 text-center text-sm font-bold tabular-nums">{q}</span>
      <button onClick={() => add({ key: k, name, price })} aria-label="Add one more" className="grid h-6 w-6 place-items-center rounded-full bg-black/15 text-base leading-none">+</button>
    </span>
  );
}

