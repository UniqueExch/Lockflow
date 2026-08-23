"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatDateTime, formatPence } from "@/lib/utils";
import type { AccessCode, Locker, Parcel, QrToken } from "@/types";

export function ConfirmationView({
  parcel,
  origin,
  accessCodes,
  qrCodes,
}: {
  parcel: Parcel;
  origin?: Locker | null;
  accessCodes: AccessCode[];
  qrCodes: Array<QrToken & { image: string }>;
}) {
  const drop = accessCodes.find((c) => c.type === "DROP_OFF" || c.type === "RETURN");
  const collect = accessCodes.find((c) => c.type === "COLLECTION");

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.2em] text-accent-deep">Booking confirmed</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">You&apos;re on the network.</h1>
      <p className="mt-3 text-muted">Booking {parcel.trackingNumber} · {formatDateTime(parcel.createdAt)}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Drop-off</p>
          <p className="mt-2 text-3xl font-semibold tracking-[0.2em]">{drop?.code}</p>
          <p className="mt-2 text-sm text-muted">{origin?.name}</p>
          {qrCodes.find((q) => q.purpose === "DROP_OFF") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qrCodes.find((q) => q.purpose === "DROP_OFF")?.image} alt="Drop-off QR" className="mt-4 w-40" />
          ) : null}
        </Card>
        <Card className="p-6">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Collection PIN</p>
          <p className="mt-2 text-3xl font-semibold tracking-[0.2em]">{collect?.code}</p>
          <p className="mt-2 text-sm text-muted">Share only with the recipient.</p>
          {qrCodes.find((q) => q.purpose === "COLLECTION") ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={qrCodes.find((q) => q.purpose === "COLLECTION")?.image} alt="Collection QR" className="mt-4 w-40" />
          ) : null}
        </Card>
      </div>
      <p className="mt-6 text-sm text-muted">Paid {formatPence(parcel.pricePence)} · Size {parcel.size}. QR payloads are short-lived tokens, never raw PINs.</p>
      <div className="mt-6 flex gap-3">
        <Button asChild>
          <Link href={`/tracking/${parcel.trackingNumber}`}>Track parcel</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/dashboard">Go to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
