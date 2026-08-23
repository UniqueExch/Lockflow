import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import { lockerService } from "@/lib/services/locker-service";
import { pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const locker = lockerService.get(id);
  return pageMeta(locker?.name ?? "Locker", locker?.location ?? "LOCKFLOW locker", `/lockers/${id}`);
}

export default async function LockerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const locker = lockerService.get(id);
  if (!locker) notFound();
  const summary = lockerService.getSummary(locker.id)!;
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
        <Badge tone={summary.status === "ONLINE" ? "good" : "warn"}>{summary.status}</Badge>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{locker.name}</h1>
        <p className="mt-2 text-muted">{locker.address}, {locker.postcode} · {locker.hours}</p>
        <div className="mt-6 flex gap-3">
          <Button asChild>
            <Link href={`/send?origin=${locker.id}`}>Reserve locker</Link>
          </Button>
          <Button asChild variant="outline">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${locker.lat},${locker.lng}`}>Get directions</a>
          </Button>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {[
            ["Available", summary.available],
            ["Occupied", summary.occupied],
            ["Reserved", summary.reserved],
            ["Health", `${locker.healthScore}%`],
          ].map(([label, value]) => (
            <Card key={label as string} className="p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">{label as string}</p>
              <p className="mt-2 text-2xl font-semibold">{value as string}</p>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
