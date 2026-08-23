import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { analyticsService } from "@/lib/services/analytics-service";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";

export async function GET() {
  try {
    await requireUser(["ADMIN"]);
    const store = getStore();
    return jsonOk({
      operations: analyticsService.operations(),
      lockers: store.lockers.map((locker) => lockerService.getSummary(locker.id)),
      parcels: store.parcels,
      users: store.users.map((user) => {
        const { passwordHash, ...safe } = user;
        void passwordHash;
        return safe;
      }),
      couriers: store.couriers,
      payments: store.payments,
      tickets: store.tickets,
      events: store.lockerEvents.slice(0, 40),
      hosts: store.hosts,
    });
  } catch (error) {
    return handleError(error);
  }
}
