import Link from "next/link";
import { ArrowRight, Leaf, Lock, Radio, Timer, Zap } from "lucide-react";
import { HowItWorks } from "@/components/landing/how-it-works";
import { StatCounter } from "@/components/landing/stat-counter";
import { HeroLocker } from "@/components/locker/hero-locker";
import { SiteShell } from "@/components/layout/site-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Smart parcel lockers",
  "Send, receive and return parcels through a secure network of smart lockers — available when you need them.",
  "/",
);

const pillars = [
  { icon: Lock, title: "Security", copy: "Unique compartment access, short-lived tokens, and server-side hardware commands." },
  { icon: Zap, title: "Speed", copy: "Reserve, drop and collect without waiting for a doorbell." },
  { icon: Timer, title: "Convenience", copy: "24/7 collection windows at stations, campuses, hospitals and workplaces." },
  { icon: Radio, title: "Connectivity", copy: "Live locker twins stream heartbeat, temperature and door-sensor state." },
  { icon: Leaf, title: "Sustainability", copy: "Fewer failed drops, fewer van miles, denser last-mile infrastructure." },
];

export default function HomePage() {
  return (
    <SiteShell invertedHeader>
      <JsonLd />
      <section className="relative overflow-hidden bg-navy-950 pb-24 pt-28 text-white">
        <div className="grid-fade pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">Smart locker network</p>
            <h1 className="mt-5 max-w-xl text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl">
              Your parcel. Your locker. Your time.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-white/65">
              Send, receive and return parcels through a secure network of smart lockers — available when you need them.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/lockers">Find a locker</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/15 bg-transparent text-white hover:bg-white/10">
                <Link href="/send">Send a parcel</Link>
              </Button>
            </div>
            <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
              {[
                ["12", "City lockers"],
                ["98%", "Uptime"],
                ["38m", "Avg collect"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-2xl font-semibold text-white">{value}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-[0.16em] text-white/40">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <HeroLocker />
        </div>
      </section>

      <section className="border-y border-line bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-3 lg:px-8">
          {[
            [1280, "+", "Daily locker events"],
            [72, "%", "Average utilisation"],
            [4.2, "%", "Return rate"],
          ].map(([value, suffix, label]) => (
            <div key={label as string}>
              <p className="text-4xl font-semibold tracking-tight text-navy-950">
                <StatCounter value={value as number} suffix={suffix as string} />
              </p>
              <p className="mt-2 text-sm text-muted">{label as string}</p>
            </div>
          ))}
        </div>
      </section>

      <HowItWorks />

      <section className="bg-paper py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 className="max-w-xl text-4xl font-semibold tracking-tight text-navy-950">Built as infrastructure, not a gadget.</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {pillars.map((pillar) => (
              <article key={pillar.title} className="rounded-[1.4rem] border border-line bg-white p-5">
                <pillar.icon className="h-5 w-5 text-accent-deep" />
                <h3 className="mt-4 text-lg font-medium">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy-950 py-20 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 md:flex-row md:items-center lg:px-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Turn deliveries into a smarter infrastructure.</h2>
            <p className="mt-3 max-w-xl text-white/60">Retailers, campuses, hospitals and property managers run LOCKFLOW as shared civic logistics.</p>
          </div>
          <Button asChild size="lg">
            <Link href="/business">Talk to our team <ArrowRight className="h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </SiteShell>
  );
}
