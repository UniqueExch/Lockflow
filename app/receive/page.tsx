import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { parcelService } from "@/lib/services/parcel-service";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Receive a parcel", "Collect a parcel from a LOCKFLOW locker with QR or PIN.", "/receive");

export default function ReceivePage() {
  const ready = parcelService.list().filter((p) => p.status === "READY_FOR_COLLECTION");
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Receive a parcel</h1>
        <p className="mt-3 text-muted">Parcels waiting in the network. Open a locker only through the authenticated backend.</p>
        <div className="mt-8 space-y-4">
          {ready.map((parcel) => (
            <Card key={parcel.id} className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="font-medium">{parcel.trackingNumber}</p>
                <p className="text-sm text-muted">For {parcel.recipientName}</p>
              </div>
              <Button asChild>
                <Link href={`/receive/${parcel.trackingNumber}`}>Open collection</Link>
              </Button>
            </Card>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
