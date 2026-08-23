import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Business parcel lockers",
  "Turn deliveries into a smarter infrastructure for retail, campuses, hospitals and property.",
  "/business",
);

const audiences = ["Retailers", "E-commerce", "Apartments", "Universities", "Hospitals", "Offices", "Couriers", "Supermarkets", "Shopping centres", "Property managers"];
const benefits = [
  "Reduce missed deliveries",
  "Reduce staff workload",
  "24/7 collection",
  "Secure parcel storage",
  "Automated notifications",
  "Real-time monitoring",
  "API integrations",
  "Analytics",
  "Reduced delivery friction",
];

export default function BusinessPage() {
  return (
    <SiteShell>
      <section className="bg-navy-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <p className="text-xs uppercase tracking-[0.2em] text-accent">Business solutions</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight">Turn deliveries into a smarter infrastructure.</h1>
          <p className="mt-5 max-w-2xl text-white/65">LOCKFLOW sits in the buildings people already visit — and removes the last-metre failure from every delivery.</p>
          <Button asChild className="mt-8" size="lg">
            <Link href="/host">Talk to our team</Link>
          </Button>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {audiences.map((item) => (
            <span key={item} className="rounded-full bg-white px-3 py-1.5 text-sm text-muted">{item}</span>
          ))}
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit} className="p-5">
              <p className="font-medium">{benefit}</p>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
