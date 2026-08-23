import { getStore } from "@/lib/store/demo-store";
import { Badge, Card } from "@/components/ui/card";

export default function MaintenancePage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Maintenance</h1>
      <div className="mt-6 space-y-3">
        {getStore().tickets.map((t) => (
          <Card key={t.id} className="p-5">
            <div className="flex justify-between">
              <p className="font-medium">{t.title}</p>
              <Badge tone={t.severity === "HIGH" ? "bad" : "warn"}>{t.severity}</Badge>
            </div>
            <p className="mt-2 text-sm text-muted">{t.description}</p>
            <p className="mt-2 text-xs text-muted">{t.lockerId} · {t.status}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
