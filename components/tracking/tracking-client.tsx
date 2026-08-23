"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Timeline } from "@/components/tracking/timeline";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import type { Locker, Parcel, TrackingEvent } from "@/types";

type TrackingPayload = {
  parcel: Parcel;
  events: TrackingEvent[];
  origin?: Pick<Locker, "name"> | null;
  destination?: Pick<Locker, "name"> | null;
};

export function TrackingClient({ initial }: { initial: TrackingPayload }) {
  const [parcel, setParcel] = useState(initial.parcel);
  const [events, setEvents] = useState(initial.events);
  const [meta, setMeta] = useState({ origin: initial.origin, destination: initial.destination });

  async function advance() {
    const res = await fetch(`/api/tracking/${parcel.trackingNumber}`, { method: "POST" });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error);
    toast.success("Timeline updated");
    setParcel(json.data.parcel);
    setEvents(json.data.events);
    setMeta({ origin: json.data.origin, destination: json.data.destination });
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_280px]">
      <Card className="p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Tracking</p>
        <h1 className="mt-2 text-3xl font-semibold">{parcel.trackingNumber}</h1>
        <p className="mt-2 text-muted">{parcel.status.replaceAll("_", " ")}</p>
        <div className="mt-8">
          <Timeline events={events} current={parcel.status} />
        </div>
        <Button className="mt-6" variant="outline" onClick={advance}>
          Advance demo state
        </Button>
      </Card>
      <div className="space-y-4">
        <Card className="p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Current location</p>
          <p className="mt-2 font-medium">{meta.destination?.name ?? meta.origin?.name ?? "Network"}</p>
          <p className="mt-2 text-sm text-muted">ETA {formatDateTime(parcel.estimatedArrival)}</p>
        </Card>
        <Card className="p-5 text-sm">
          <p>Size {parcel.size}</p>
          <p className="mt-1">Sender ID {parcel.senderId}</p>
          <p className="mt-1">Recipient {parcel.recipientName}</p>
        </Card>
      </div>
    </div>
  );
}
