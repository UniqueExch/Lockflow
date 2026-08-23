import { getStore } from "@/lib/store/demo-store";
import { Card } from "@/components/ui/card";

export default function DeliveriesPage() {
  const parcels = getStore().parcels;
  return (
    <div>
      <h1 className="text-3xl font-semibold">Deliveries</h1>
      <div className="mt-6 space-y-3">
        {parcels.map((p) => (
          <Card key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
            <span className="font-medium">{p.trackingNumber}</span>
            <span>{p.status.replaceAll("_", " ")}</span>
            <span className="text-muted">{p.recipientName}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
