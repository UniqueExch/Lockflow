"use client";

import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { AnalyticsSnapshot } from "@/types";

export function OpsCharts({ data }: { data: AnalyticsSnapshot }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <ChartCard title="Deliveries per day">
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={data.series}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e6e9ef" />
            <XAxis dataKey="label" hide={data.series.length > 14} />
            <YAxis />
            <Tooltip />
            <Area dataKey="deliveries" stroke="#0b1220" fill="#1ee6a8" fillOpacity={0.25} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Revenue">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.series}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e6e9ef" />
            <XAxis dataKey="label" hide={data.series.length > 14} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenuePence" fill="#4d9fff" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Failed deliveries">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.series}>
            <XAxis dataKey="label" hide={data.series.length > 14} />
            <Tooltip />
            <Bar dataKey="failed" fill="#ff6b6b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
      <ChartCard title="Compartment utilisation">
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={data.compartmentUtilisation}>
            <XAxis dataKey="size" />
            <Tooltip />
            <Bar dataKey="value" fill="#12b886" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-[1.4rem] border border-line bg-white p-4">
      <p className="mb-3 text-sm font-medium">{title}</p>
      {children}
    </div>
  );
}
