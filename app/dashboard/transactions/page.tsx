import { getSessionUser } from "@/lib/auth/session";
import { paymentService } from "@/lib/services/payment-service";
import { formatPence, formatDateTime } from "@/lib/utils";
import { Card } from "@/components/ui/card";

export default async function TransactionsPage() {
  const user = await getSessionUser();
  const payments = paymentService.list(user?.id);
  return (
    <div>
      <h1 className="text-3xl font-semibold">Transactions</h1>
      <div className="mt-6 space-y-3">
        {payments.map((p) => (
          <Card key={p.id} className="flex items-center justify-between p-4 text-sm">
            <span>{p.providerRef}</span>
            <span>{formatPence(p.amountPence)}</span>
            <span className="text-muted">{formatDateTime(p.createdAt)}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
