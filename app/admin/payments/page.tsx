import { getStore } from "@/lib/store/demo-store";
import { formatPence } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export default function PaymentsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Payments</h1>
      <div className="mt-6 space-y-3">
        {getStore().payments.map((p) => (
          <Card key={p.id} className="flex justify-between p-4 text-sm">
            <span>{p.providerRef}</span>
            <span>{formatPence(p.amountPence)}</span>
            <span className="text-muted">{p.status}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
