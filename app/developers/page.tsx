import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Developers", "LOCKFLOW API for merchants, couriers and locker operators.", "/developers");

const endpoints = [
  "Create delivery",
  "Reserve locker",
  "Get locker availability",
  "Generate access code",
  "Open locker",
  "Track parcel",
  "Create return",
  "Get locker status",
  "Get transaction history",
];

export default function DevelopersPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">LOCKFLOW API</h1>
        <p className="mt-3 text-muted">Merchant → LOCKFLOW API → locker network → customer.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card className="bg-navy-950 p-6 font-mono text-sm text-accent">
            <pre className="overflow-x-auto whitespace-pre-wrap">{`POST /v1/deliveries
{
  "originLockerId": "LCK-CENTRAL",
  "destinationLockerId": "LCK-CANARY",
  "size": "M",
  "recipient": { "email": "maya@lockflow.demo" }
}`}</pre>
          </Card>
          <Card className="p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-muted">Prepared for OpenAPI</p>
            <ul className="mt-4 space-y-2 text-sm">
              {endpoints.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </SiteShell>
  );
}
