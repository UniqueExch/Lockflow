import { lockerService } from "@/lib/services/locker-service";
import { Card } from "@/components/ui/card";

export default function DashboardLockersPage() {
  const lockers = lockerService.list({ lat: 51.53, lng: -0.12 }).slice(0, 6);
  return (
    <div>
      <h1 className="text-3xl font-semibold">My lockers</h1>
      <div className="mt-6 grid gap-3 md:grid-cols-2">
        {lockers.map((l) => (
          <Card key={l.id} className="p-5">
            <p className="font-medium">{l.name}</p>
            <p className="mt-1 text-sm text-muted">{l.available} available · {l.hours}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
