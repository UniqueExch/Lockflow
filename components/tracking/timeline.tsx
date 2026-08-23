"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ParcelStatus, TrackingEvent } from "@/types";

const order: ParcelStatus[] = [
  "BOOKED",
  "LOCKER_RESERVED",
  "DROPPED_OFF",
  "IN_TRANSIT",
  "ARRIVED",
  "READY_FOR_COLLECTION",
  "COLLECTED",
];

export function Timeline({ events, current }: { events: TrackingEvent[]; current: ParcelStatus }) {
  const reduce = useReducedMotion();
  const path = current.startsWith("RETURN")
    ? (["BOOKED", "RETURN_RECEIVED", "RETURN_IN_TRANSIT", "RETURN_DELIVERED"] as ParcelStatus[])
    : order;
  return (
    <ol className="space-y-4">
      {path.map((status, index) => {
        const event = events.find((e) => e.status === status);
        const reached = path.indexOf(current) >= index || Boolean(event);
        return (
          <motion.li
            key={status}
            initial={reduce ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="flex gap-4"
          >
            <span className={`mt-1 h-3 w-3 rounded-full ${reached ? "bg-accent" : "bg-line"}`} />
            <div>
              <p className="font-medium">{event?.title ?? status.replaceAll("_", " ")}</p>
              <p className="text-sm text-muted">{event?.description ?? "Pending"}</p>
              {event ? <p className="mt-1 text-xs text-muted">{new Date(event.timestamp).toLocaleString("en-GB")}</p> : null}
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
