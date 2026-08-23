"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Radio, ScanLine, ShieldCheck, Wifi } from "lucide-react";

const cells = [
  "AVAILABLE", "OCCUPIED", "AVAILABLE", "RESERVED",
  "OCCUPIED", "AVAILABLE", "AVAILABLE", "OCCUPIED",
  "AVAILABLE", "RESERVED", "AVAILABLE", "FAULT",
  "OCCUPIED", "AVAILABLE", "AVAILABLE", "OCCUPIED",
  "AVAILABLE", "AVAILABLE", "RESERVED", "AVAILABLE",
] as const;

const colors: Record<(typeof cells)[number], string> = {
  AVAILABLE: "bg-accent/80",
  OCCUPIED: "bg-navy-700",
  RESERVED: "bg-signal/80",
  FAULT: "bg-danger/80",
};

export function HeroLocker() {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute -inset-8 rounded-[2.5rem] bg-accent/10 blur-3xl" />
      <div className="glow-ring relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0e1728] p-4">
        <div className="mb-3 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.2em] text-white/45">
          <span className="inline-flex items-center gap-1.5 text-accent">
            <Radio className="h-3.5 w-3.5" /> Live twin
          </span>
          <span>LCK-CENTRAL · 98%</span>
        </div>
        <div className="rounded-[1.4rem] bg-navy-950 p-3">
          <div className="mb-3 grid grid-cols-[1fr_88px] gap-3">
            <div className="rounded-2xl border border-white/8 bg-gradient-to-br from-white/8 to-white/0 p-3">
              <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">Touchscreen</p>
              <p className="mt-2 text-lg font-medium text-white">Scan or enter PIN</p>
              <p className="mt-1 text-xs text-white/50">Secure session · 28s remaining</p>
            </div>
            <div className="grid place-items-center rounded-2xl border border-accent/30 bg-accent/10">
              <motion.div
                animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="grid place-items-center text-accent"
              >
                <ScanLine className="h-7 w-7" />
                <span className="mt-1 text-[10px] uppercase tracking-widest">QR</span>
              </motion.div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {cells.map((state, index) => (
              <motion.div
                key={`${state}-${index}`}
                initial={reduce ? false : { opacity: 0.4, scale: 0.94 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.02 }}
                className="relative h-12 overflow-hidden rounded-lg border border-white/8 bg-[#182236]"
              >
                <span className={`absolute inset-x-1 top-1 h-1.5 rounded-full ${colors[state]}`} />
                <span className="absolute inset-x-2 bottom-2 top-4 rounded-md bg-white/4" />
              </motion.div>
            ))}
          </div>
        </div>
        <div className="mt-3 flex items-center justify-between px-1 text-xs text-white/55">
          <span className="inline-flex items-center gap-1.5"><Wifi className="h-3.5 w-3.5 text-accent" /> Connected</span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-signal" /> Tamper idle</span>
        </div>
      </div>
    </motion.div>
  );
}
