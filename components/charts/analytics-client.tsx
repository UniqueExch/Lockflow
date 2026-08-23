"use client";

import { useState } from "react";
import { OpsCharts } from "@/components/charts/ops-charts";
import { Card } from "@/components/ui/card";
import { formatPence } from "@/lib/utils";
import type { AnalyticsSnapshot } from "@/types";

const ranges: AnalyticsSnapshot["range"][] = ["7d", "30d", "90d", "12m"];

export function AnalyticsClient({ initial }: { initial: AnalyticsSnapshot }) {
  const [data, setData] = useState(initial);
  const [range, setRange] = useState<AnalyticsSnapshot["range"]>("7d");

  async function change(next: AnalyticsSnapshot["range"]) {
    setRange(next);
    const res = await fetch(`/api/analytics?range=${next}`);
    const json = await res.json();
    if (json.ok) setData(json.data.analytics);
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap gap-2">
        {ranges.map((r) => (
          <button key={r} type="button" onClick={() => change(r)} className={`rounded-full px-3 py-1.5 text-sm ${range === r ? "bg-navy-950 text-white" : "bg-white"}`}>
            {r}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          ["Utilisation", `${data.utilisation}%`],
          ["Avg collection", `${data.averageCollectionMinutes}m`],
          ["Avg delivery", `${data.averageDeliveryHours}h`],
          ["Revenue", formatPence(data.revenuePence)],
          ["Volume", data.parcelVolume],
          ["Failure rate", `${data.failureRate}%`],
          ["Return rate", `${data.returnRate}%`],
          ["Peak hour", data.peakHour],
          ["Peak location", data.peakLocation],
        ].map(([label, value]) => (
          <Card key={label as string} className="p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{label as string}</p>
            <p className="mt-2 text-xl font-semibold">{value as string}</p>
          </Card>
        ))}
      </div>
      <div className="mt-6">
        <OpsCharts data={data} />
      </div>
    </div>
  );
}
