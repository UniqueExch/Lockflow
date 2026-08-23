import { getStore } from "@/lib/store/demo-store";
import { Badge, Card } from "@/components/ui/card";

export default function CouriersPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Couriers</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {getStore().couriers.map((c) => (
          <Card key={c.id} className="p-5">
            <p className="font-medium">{c.name}</p>
            <p className="text-sm text-muted">{c.callSign} · {c.vehicle} · {c.zone}</p>
            <Badge className="mt-3" tone={c.status === "ON_ROUTE" ? "info" : "good"}>{c.status}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}
