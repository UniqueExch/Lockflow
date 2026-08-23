import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { lockerService } from "@/lib/services/locker-service";
import { notificationService } from "@/lib/services/notification-service";
import { parcelService } from "@/lib/services/parcel-service";
import { paymentService } from "@/lib/services/payment-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { formatPence } from "@/lib/utils";

export default async function DashboardPage() {
  const user = await getSessionUser();
  if (!user) return null;
  const parcels = parcelService.list(user.id);
  const payments = paymentService.list(user.id);
  const lockers = lockerService.list({ lat: 51.53, lng: -0.12 }).slice(0, 3);
  const notes = notificationService.list(user.id).slice(0, 3);
  const cards = [
    ["Active deliveries", parcels.filter((p) => !["COLLECTED", "FAILED", "RETURN_DELIVERED"].includes(p.status)).length],
    ["Ready for collection", parcels.filter((p) => p.status === "READY_FOR_COLLECTION").length],
    ["Parcels sent", parcels.filter((p) => p.senderId === user.id).length],
    ["Parcels received", parcels.filter((p) => p.recipientEmail === user.email).length],
    ["Total spent", formatPence(payments.reduce((n, p) => n + p.amountPence, 0))],
  ];

  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Overview</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Good to see you, {user.name.split(" ")[0]}.</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        {cards.map(([label, value]) => (
          <Card key={label as string} className="p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{label as string}</p>
            <p className="mt-2 text-2xl font-semibold">{value as string}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Button asChild><Link href="/send">Send a parcel</Link></Button>
        <Button asChild variant="outline"><Link href="/receive">Receive a parcel</Link></Button>
        <Button asChild variant="outline"><Link href="/lockers">Find locker</Link></Button>
        <Button asChild variant="outline"><Link href="/tracking">Track parcel</Link></Button>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="font-medium">Recent deliveries</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {parcels.slice(0, 4).map((p) => (
              <li key={p.id} className="flex justify-between gap-3">
                <Link href={`/tracking/${p.trackingNumber}`} className="font-medium">{p.trackingNumber}</Link>
                <span className="text-muted">{p.status.replaceAll("_", " ")}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5">
          <h2 className="font-medium">Nearby lockers</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {lockers.map((l) => (
              <li key={l.id} className="flex justify-between">
                <span>{l.name}</span>
                <span className="text-muted">{l.available} open</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="p-5 lg:col-span-2">
          <h2 className="font-medium">Notifications</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {notes.map((n) => (
              <li key={n.id}>
                <p className="font-medium">{n.title}</p>
                <p className="text-muted">{n.body}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
