"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import type { AccessCode, Locker, Parcel, QrToken } from "@/types";

export function CollectionExperience({
  parcel,
  destination,
  accessCodes,
  qrCodes,
}: {
  parcel: Parcel;
  destination?: Locker | null;
  accessCodes: AccessCode[];
  qrCodes: Array<QrToken & { image: string }>;
}) {
  const [opening, setOpening] = useState(false);
  const access = accessCodes.find((c) => c.type === "COLLECTION");
  const qr = qrCodes.find((q) => q.purpose === "COLLECTION");

  async function openLocker() {
    setOpening(true);
    const res = await fetch(`/api/parcels/${parcel.id}/open`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pin: access?.code, token: qr?.token }),
    });
    const json = await res.json();
    setOpening(false);
    if (!json.ok) return toast.error(json.error ?? "Sign in required");
    toast.success("Locker opened via IoT gateway simulation");
  }

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">Collection</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Your parcel is ready.</h1>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <p className="text-sm text-muted">Parcel ID</p>
          <p className="mt-1 text-xl font-semibold">{parcel.trackingNumber}</p>
          <p className="mt-4 text-sm text-muted">Locker</p>
          <p className="font-medium">{destination?.name}</p>
          <p className="mt-4 text-sm text-muted">Compartment</p>
          <p className="font-medium">{parcel.destinationCompartmentId ?? "Assigned on arrival"}</p>
          <p className="mt-4 text-sm text-muted">Collect by</p>
          <p className="font-medium">{parcel.collectionDeadline ? formatDateTime(parcel.collectionDeadline) : "—"}</p>
          <p className="mt-4 text-sm text-muted">Hours</p>
          <p className="font-medium">{destination?.hours}</p>
        </Card>
        <Card className="p-6">
          <p className="text-sm text-muted">Collection PIN</p>
          <p className="mt-2 text-4xl font-semibold tracking-[0.18em]">{access?.code}</p>
          {qr ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qr.image} alt="Collection QR" className="mt-4 w-40" />
          ) : null}
        </Card>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={openLocker} disabled={opening}>{opening ? "Opening…" : "Open locker"}</Button>
        {destination ? (
          <Button asChild variant="outline">
            <a href={`https://www.google.com/maps/dir/?api=1&destination=${destination.lat},${destination.lng}`}>Get directions</a>
          </Button>
        ) : null}
        <Button
          variant="outline"
          onClick={async () => {
            await navigator.clipboard.writeText(`Collect ${parcel.trackingNumber} with PIN ${access?.code}`);
            toast.success("Collection access copied");
          }}
        >
          Share collection access
        </Button>
      </div>
    </div>
  );
}
