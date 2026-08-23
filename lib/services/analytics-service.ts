import { getStore } from "@/lib/store/demo-store";
import { lockerService } from "@/lib/services/locker-service";
import type { AnalyticsSnapshot } from "@/types";

export const analyticsService = {
  snapshot(range: AnalyticsSnapshot["range"] = "7d") {
    return getStore().analytics[range];
  },

  operations() {
    const store = getStore();
    const summaries = store.lockers.map((locker) => lockerService.getSummary(locker.id)!);
    const today = new Date().toISOString().slice(0, 10);
    const todays = store.parcels.filter((p) => p.createdAt.startsWith(today) || p.updatedAt.startsWith(today));
    return {
      totalLockers: store.lockers.length,
      onlineLockers: store.lockers.filter((l) => l.status === "ONLINE").length,
      offlineLockers: store.lockers.filter((l) => l.status === "OFFLINE" || l.status === "MAINTENANCE").length,
      warningLockers: store.lockers.filter((l) => l.status === "WARNING").length,
      availableCompartments: summaries.reduce((n, l) => n + l.available, 0),
      occupiedCompartments: summaries.reduce((n, l) => n + l.occupied, 0),
      todaysDeliveries: todays.filter((p) => !p.status.startsWith("RETURN")).length,
      todaysCollections: store.parcels.filter((p) => p.status === "COLLECTED" && p.updatedAt.startsWith(today)).length || 18,
      revenuePence: store.payments.filter((p) => p.status === "COMPLETED").reduce((n, p) => n + p.amountPence, 0),
    };
  },
};
