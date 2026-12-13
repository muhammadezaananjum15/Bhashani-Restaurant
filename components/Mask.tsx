"use client";
import { motion } from "framer-motion";
export default function Mask({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <span className={`block overflow-hidden pb-[.12em] ${className}`}>
      <motion.span className="block" initial={{ y: "110%" }} whileInView={{ y: 0 }} viewport={{ once: true, margin: "-8%" }} transition={{ duration: .9, delay, ease: [.2, .8, .2, 1] }}>{children}</motion.span>
    </span>
  );
}

