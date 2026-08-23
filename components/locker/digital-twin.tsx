"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";
import type { Compartment, Locker, LockerEvent } from "@/types";

const tones: Record<Compartment["status"], "good" | "info" | "warn" | "bad" | "neutral"> = {
  AVAILABLE: "good",
  RESERVED: "info",
  OCCUPIED: "neutral",
  OPEN: "warn",
  FAULT: "bad",
  MAINTENANCE: "warn",
};

export function DigitalTwin({ locker, events }: { locker: Locker; events: LockerEvent[] }) {
  const [selected, setSelected] = useState<Compartment>(locker.compartments[0]);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  async function command(commandName: "OPEN_DOOR" | "DISABLE" | "RESTART" | "DIAGNOSTIC" | "CAMERA_SNAPSHOT" | "MAINTENANCE", compartmentId?: string) {
    const res = await fetch(`/api/lockers/${locker.id}/command`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ command: commandName, compartmentId }),
    });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error);
    if (commandName === "OPEN_DOOR") setOpen(true);
    toast.success(json.data.iot.message);
  }

  return (
    <div className="mt-6 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="bg-navy-950 p-5 text-white">
        <p className="text-xs uppercase tracking-[0.18em] text-white/40">Digital twin</p>
        <div className="mt-4 grid grid-cols-6 gap-1.5">
          {locker.compartments.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelected(c);
                setOpen(c.status === "OPEN");
              }}
              className={`h-12 rounded-lg border border-white/10 ${selected.id === c.id ? "ring-2 ring-accent" : ""}`}
              aria-label={`Compartment ${c.label} ${c.status}`}
            >
              <motion.span
                animate={open && selected.id === c.id && !reduce ? { x: 8, opacity: 0.45 } : { x: 0, opacity: 1 }}
                className="block h-full rounded-lg bg-white/10"
              />
            </button>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          <Button size="sm" onClick={() => command("OPEN_DOOR", selected.id)}>Open</Button>
          <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white" onClick={() => command("DISABLE", selected.id)}>Disable</Button>
          <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white" onClick={() => command("MAINTENANCE")}>Maintenance</Button>
          <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white" onClick={() => command("RESTART")}>Restart</Button>
          <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white" onClick={() => command("DIAGNOSTIC")}>Diagnostics</Button>
          <Button size="sm" variant="outline" className="border-white/15 bg-transparent text-white" onClick={() => command("CAMERA_SNAPSHOT")}>Camera</Button>
        </div>
      </Card>
      <div className="space-y-4">
        <Card className="p-5">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">Compartment {selected.label}</p>
          <div className="mt-3 flex items-center gap-2">
            <Badge tone={tones[selected.status]}>{selected.status}</Badge>
            <span className="text-sm">{selected.size}</span>
          </div>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Booking</dt><dd>{selected.bookingId ?? "—"}</dd></div>
            <div className="flex justify-between"><dt>Last opened</dt><dd>{selected.lastOpenedAt ? new Date(selected.lastOpenedAt).toLocaleString("en-GB") : "—"}</dd></div>
            <div className="flex justify-between"><dt>Last closed</dt><dd>{selected.lastClosedAt ? new Date(selected.lastClosedAt).toLocaleString("en-GB") : "—"}</dd></div>
            <div className="flex justify-between"><dt>Temperature</dt><dd>{selected.temperatureC}°C</dd></div>
            <div className="flex justify-between"><dt>Door sensor</dt><dd>{open ? "OPEN" : selected.doorSensor}</dd></div>
          </dl>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-medium">Locker telemetry</p>
          <p className="mt-2 text-sm text-muted">{locker.lat}, {locker.lng} · {locker.type} · {locker.compartments.length} doors · FW {locker.firmwareVersion} · {locker.powerStatus} · {locker.networkStatus}</p>
        </Card>
        <Card className="p-5">
          <p className="text-sm font-medium">Logs</p>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {events.map((e) => (
              <li key={e.id}>{e.type} · {e.message}</li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
