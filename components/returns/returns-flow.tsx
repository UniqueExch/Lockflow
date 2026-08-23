"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { LockerSummary, Parcel } from "@/types";

export function ReturnsFlow({ parcels, lockers }: { parcels: Parcel[]; lockers: LockerSummary[] }) {
  const [originalParcelId, setOriginalParcelId] = useState(parcels[0]?.id ?? "");
  const [lockerId, setLockerId] = useState(lockers[0]?.id ?? "");
  const [result, setResult] = useState<{
    parcel: Parcel;
    access: { code: string };
    qrImage: string;
  } | null>(null);

  async function createReturn() {
    const res = await fetch("/api/returns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ originalParcelId, lockerId }),
    });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error ?? "Sign in to create a return");
    setResult(json.data);
    toast.success("Return QR generated");
  }

  return (
    <Card className="p-6">
      <label className="text-sm font-medium">Order</label>
      <select className="mt-2 h-11 w-full rounded-2xl border border-line px-3" value={originalParcelId} onChange={(e) => setOriginalParcelId(e.target.value)}>
        {parcels.map((p) => (
          <option key={p.id} value={p.id}>{p.trackingNumber} · {p.status.replaceAll("_", " ")}</option>
        ))}
      </select>
      <label className="mt-4 block text-sm font-medium">Locker</label>
      <select className="mt-2 h-11 w-full rounded-2xl border border-line px-3" value={lockerId} onChange={(e) => setLockerId(e.target.value)}>
        {lockers.map((l) => (
          <option key={l.id} value={l.id}>{l.name}</option>
        ))}
      </select>
      <Button className="mt-5" onClick={createReturn}>Generate return QR</Button>
      {result ? (
        <div className="mt-6 rounded-2xl bg-paper p-5">
          <p className="text-sm text-muted">{result.parcel.status.replaceAll("_", " ")}</p>
          <p className="mt-2 text-2xl font-semibold">{result.parcel.trackingNumber}</p>
          <p className="mt-2 tracking-[0.18em]">{result.access.code}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={result.qrImage} alt="Return QR" className="mt-4 w-36" />
          <p className="mt-3 text-sm text-muted">States flow: Return received → Return in transit → Return delivered.</p>
        </div>
      ) : null}
    </Card>
  );
}
