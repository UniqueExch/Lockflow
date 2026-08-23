import { OpsCharts } from "@/components/charts/ops-charts";
import { analyticsService } from "@/lib/services/analytics-service";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";
import { Badge, Card } from "@/components/ui/card";
import { formatPence } from "@/lib/utils";

export default function AdminOverviewPage() {
  const ops = analyticsService.operations();
  const analytics = analyticsService.snapshot("7d");
  const lockers = getStore().lockers.map((l) => lockerService.getSummary(l.id)!);
  const metrics = [
    ["Total lockers", ops.totalLockers],
    ["Online", ops.onlineLockers],
    ["Offline", ops.offlineLockers],
    ["Available", ops.availableCompartments],
    ["Occupied", ops.occupiedCompartments],
    ["Today deliveries", ops.todaysDeliveries],
    ["Today collections", ops.todaysCollections],
    ["Revenue", formatPence(ops.revenuePence)],
  ];
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.18em] text-muted">Control centre</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight">Network pulse</h1>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value]) => (
          <Card key={label as string} className="p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{label as string}</p>
            <p className="mt-2 text-2xl font-semibold">{value as string}</p>
          </Card>
        ))}
      </div>
      <div className="mt-8">
        <OpsCharts data={analytics} />
      </div>
      <Card className="mt-8 overflow-x-auto p-0">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-[0.12em] text-muted">
            <tr>
              {"Locker ID,Location,Status,Available,Occupied,Temp,Connectivity,Last sync,Health".split(",").map((h) => (
                <th key={h} className="px-4 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lockers.map((l) => (
              <tr key={l.id} className="border-t border-line">
                <td className="px-4 py-3 font-medium">{l.id}</td>
                <td className="px-4 py-3">{l.location}</td>
                <td className="px-4 py-3"><Badge tone={l.status === "ONLINE" ? "good" : l.status === "WARNING" ? "warn" : "bad"}>{l.status}</Badge></td>
                <td className="px-4 py-3">{l.available}</td>
                <td className="px-4 py-3">{l.occupied}</td>
                <td className="px-4 py-3">{l.temperatureC}°C</td>
                <td className="px-4 py-3">{l.connectivity}%</td>
                <td className="px-4 py-3">{new Date(l.lastSync).toLocaleTimeString("en-GB")}</td>
                <td className="px-4 py-3">{l.healthScore}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
