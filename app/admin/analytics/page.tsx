import { AnalyticsClient } from "@/components/charts/analytics-client";
import { analyticsService } from "@/lib/services/analytics-service";

export default function AnalyticsPage() {
  const initial = analyticsService.snapshot("7d");
  return (
    <div>
      <h1 className="text-3xl font-semibold">Analytics</h1>
      <AnalyticsClient initial={initial} />
    </div>
  );
}
