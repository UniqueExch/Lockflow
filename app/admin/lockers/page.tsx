import Link from "next/link";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";
import { Badge, Card } from "@/components/ui/card";

export default function AdminLockersPage() {
  const lockers = getStore().lockers.map((l) => lockerService.getSummary(l.id)!);
  return (
    <div>
      <h1 className="text-3xl font-semibold">Live lockers</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {lockers.map((l) => (
          <Link key={l.id} href={`/admin/lockers/${l.slug}`}>
            <Card className="p-5 transition hover:-translate-y-0.5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-medium">{l.name}</p>
                  <p className="text-sm text-muted">{l.id} · {l.firmwareVersion}</p>
                </div>
                <Badge tone={l.status === "ONLINE" ? "good" : l.status === "WARNING" ? "warn" : "bad"}>{l.status}</Badge>
              </div>
              <p className="mt-3 text-sm text-muted">{l.available} available · {l.occupied} occupied · heartbeat {new Date(l.lastHeartbeat).toLocaleTimeString("en-GB")}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
