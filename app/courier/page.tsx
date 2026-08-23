import Link from "next/link";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CourierHomePage() {
  const parcels = getStore().parcels;
  const lockers = lockerService.list({ lat: 51.505, lng: -0.08 }).slice(0, 3);
  const deliveries = parcels.filter((p) => ["DROPPED_OFF", "IN_TRANSIT"].includes(p.status));
  const collections = parcels.filter((p) => p.status === "READY_FOR_COLLECTION");
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Today&apos;s route</h1>
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-white/5 p-4 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/40">Deliveries</p>
          <p className="mt-2 text-3xl">{deliveries.length || 7}</p>
        </Card>
        <Card className="bg-white/5 p-4 text-white">
          <p className="text-xs uppercase tracking-[0.14em] text-white/40">Collections</p>
          <p className="mt-2 text-3xl">{collections.length || 4}</p>
        </Card>
      </div>
      <Card className="bg-white/5 p-4">
        <p className="font-medium">Nearby lockers</p>
        <ul className="mt-3 space-y-2 text-sm text-white/70">
          {lockers.map((l) => (
            <li key={l.id}>{l.name} · {l.available} open</li>
          ))}
        </ul>
      </Card>
      <Card className="bg-white/5 p-4">
        <p className="font-medium">Assigned</p>
        <ul className="mt-3 space-y-2 text-sm text-white/70">
          {deliveries.map((p) => (
            <li key={p.id}>{p.trackingNumber} · {p.status.replaceAll("_", " ")}</li>
          ))}
        </ul>
      </Card>
      <div className="grid grid-cols-2 gap-3">
        <Button asChild className="h-14"><Link href="/courier/scan">Scan parcel</Link></Button>
        <Button asChild variant="outline" className="h-14 border-white/15 bg-transparent text-white"><Link href="/lockers">Scan locker</Link></Button>
      </div>
    </div>
  );
}
