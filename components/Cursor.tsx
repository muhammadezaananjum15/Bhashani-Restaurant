"use client";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const x = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 });
  const y = useSpring(useMotionValue(-100), { stiffness: 500, damping: 40 });
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setOn(true);
    const m = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); setLabel((e.target as HTMLElement).closest("[data-cursor]")?.getAttribute("data-cursor") ?? ""); };
    addEventListener("mousemove", m); return () => removeEventListener("mousemove", m);
  }, [x, y]);
  if (!on) return null;
  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[120]">
      <motion.div animate={{ width: label ? 84 : 0, height: label ? 84 : 0, opacity: label ? 1 : 0 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="mono -ml-0 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-ink/85 text-center text-white backdrop-blur">{label}</motion.div>
    </motion.div>
  );
}

