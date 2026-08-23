import { analyticsService } from "@/lib/services/analytics-service";
import { Card } from "@/components/ui/card";

export default function ReportsPage() {
  const snap = analyticsService.snapshot("30d");
  return (
    <div>
      <h1 className="text-3xl font-semibold">Reports</h1>
      <Card className="mt-6 p-6">
        <p className="text-sm text-muted">30-day operations brief</p>
        <p className="mt-3 text-lg">Peak activity at {snap.peakLocation} around {snap.peakHour}. Failure rate {snap.failureRate}%. Collection average {snap.averageCollectionMinutes} minutes.</p>
      </Card>
    </div>
  );
}
