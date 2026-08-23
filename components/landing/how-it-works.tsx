"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Bell, BookOpen, PackageCheck, QrCode } from "lucide-react";

const steps = [
  { title: "Book", copy: "Choose a locker and parcel size.", icon: BookOpen },
  { title: "Drop", copy: "Receive your secure QR or access code and place the parcel inside.", icon: QrCode },
  { title: "Notify", copy: "The recipient automatically receives a notification.", icon: Bell },
  { title: "Collect", copy: "The recipient scans the QR code or enters the secure PIN.", icon: PackageCheck },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const Icon = steps[active].icon;
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">How it works</p>
        <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight text-navy-950">Four steps. No missed knocks.</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-[320px_1fr]">
          <div className="flex flex-col gap-2">
            {steps.map((step, index) => (
              <button
                key={step.title}
                type="button"
                onClick={() => setActive(index)}
                className={`rounded-2xl px-4 py-4 text-left transition ${active === index ? "bg-navy-950 text-white" : "bg-paper text-ink hover:bg-line"}`}
              >
                <p className="text-[11px] uppercase tracking-[0.18em] opacity-60">Step {index + 1}</p>
                <p className="mt-1 text-lg font-medium">{step.title}</p>
                <p className={`mt-1 text-sm ${active === index ? "text-white/65" : "text-muted"}`}>{step.copy}</p>
              </button>
            ))}
          </div>
          <div className="relative overflow-hidden rounded-[1.8rem] bg-navy-950 p-8 text-white">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.28 }}
                className="flex h-full min-h-[320px] flex-col justify-between"
              >
                <Icon className="h-10 w-10 text-accent" />
                <div>
                  <p className="text-sm uppercase tracking-[0.2em] text-white/40">Step {active + 1}</p>
                  <h3 className="mt-2 text-4xl font-semibold">{steps[active].title}</h3>
                  <p className="mt-3 max-w-md text-lg text-white/65">{steps[active].copy}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
