import { SiteShell } from "@/components/layout/site-shell";
import { Card } from "@/components/ui/card";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Security", "How LOCKFLOW keeps locker access encrypted, unique and auditable.", "/security");

const items = [
  "Encrypted communication",
  "Secure access codes",
  "QR authentication",
  "Unique compartment access",
  "Audit logs",
  "Role-based access",
  "Device authentication",
  "Tamper monitoring",
  "Camera integration",
  "Real-time locker monitoring",
];

export default function SecurityPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-16 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Physical locks, digital discipline.</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">
          A locker stays locked until an authorised access event is approved by the backend, forwarded through the IoT gateway, and acknowledged by the controller.
        </p>
        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {items.map((item) => (
            <Card key={item} className="p-5">
              <p className="font-medium">{item}</p>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
