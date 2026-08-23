import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { parcelService } from "@/lib/services/parcel-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default async function DashboardReceivePage() {
  const user = await getSessionUser();
  const parcels = parcelService.list(user?.id).filter((p) => p.status === "READY_FOR_COLLECTION");
  return (
    <div>
      <h1 className="text-3xl font-semibold">Receive parcel</h1>
      <div className="mt-6 space-y-3">
        {parcels.length === 0 ? <p className="text-muted">Nothing waiting right now.</p> : null}
        {parcels.map((p) => (
          <Card key={p.id} className="flex items-center justify-between p-4">
            <span>{p.trackingNumber}</span>
            <Button asChild size="sm"><Link href={`/receive/${p.trackingNumber}`}>Collect</Link></Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
