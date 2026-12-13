"use client";
import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { WHATSAPP_NUMBER } from "@/lib/menu";

export type Line = { key: string; name: string; price: number; qty: number };
type Ctx = {
  lines: Line[]; count: number; total: number; open: boolean; toast: string | null;
  setOpen: (v: boolean) => void; add: (l: Omit<Line, "qty">) => void; dec: (key: string) => void; remove: (key: string) => void; clear: () => void;
  qty: (key: string) => number; checkout: (c: { name: string; phone: string; address: string; notes: string }) => void;
};
const C = createContext<Ctx>(null as unknown as Ctx);
export const useCart = () => useContext(C);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>([]);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => { try { const s = localStorage.getItem("bhashani-cart"); if (s) setLines(JSON.parse(s)); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) try { localStorage.setItem("bhashani-cart", JSON.stringify(lines)); } catch {} }, [lines, ready]);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 1800); return () => clearTimeout(t); }, [toast]);

  const v = useMemo<Ctx>(() => ({
    lines, open, toast, setOpen,
    count: lines.reduce((a, l) => a + l.qty, 0),
    total: lines.reduce((a, l) => a + l.qty * l.price, 0),
    add: (l) => { setLines((p) => p.some((x) => x.key === l.key) ? p.map((x) => x.key === l.key ? { ...x, qty: x.qty + 1 } : x) : [...p, { ...l, qty: 1 }]); setToast(`${l.name} added`); },
    dec: (k) => setLines((p) => p.flatMap((x) => x.key === k ? (x.qty > 1 ? [{ ...x, qty: x.qty - 1 }] : []) : [x])),
    remove: (k) => setLines((p) => p.filter((x) => x.key !== k)),
    clear: () => setLines([]),
    qty: (k) => lines.find((x) => x.key === k)?.qty ?? 0,
    checkout: (c) => {
      const total = lines.reduce((a, l) => a + l.qty * l.price, 0);
      const msg: string = ([
        "*New Order — Bhashani Restaurant*", "",
        ...lines.map((l) => `${l.qty} x ${l.name} — Rs. ${l.qty * l.price}`), "",
        `*Subtotal: Rs. ${total}*`, "(Delivery charges extra, according to area)", "",
        `Name: ${c.name}`, (c.phone ? `Phone: ${c.phone}` : false), `Address: ${c.address}`, (c.notes ? `Notes: ${c.notes}` : false),
      ] as (string | false)[]).filter((x) => x !== false).join("\n");
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    },
  }), [lines, open, toast]);
  return <C.Provider value={v}>{children}</C.Provider>;
}

