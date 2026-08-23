import { haversineMiles } from "@/lib/utils";
import { getStore } from "@/lib/store/demo-store";
import type {
  AvailabilityBySize,
  Compartment,
  CompartmentSize,
  Locker,
  LockerStatus,
  LockerSummary,
} from "@/types";

function availability(compartments: Compartment[]): AvailabilityBySize {
  const empty = { XS: 0, S: 0, M: 0, L: 0, XL: 0 };
  return compartments.reduce((acc, c) => {
    if (c.status === "AVAILABLE" && !c.disabled) acc[c.size] += 1;
    return acc;
  }, empty);
}

export function toSummary(locker: Locker, origin?: { lat: number; lng: number }): LockerSummary {
  const { compartments, ...rest } = locker;
  return {
    ...rest,
    available: compartments.filter((c) => c.status === "AVAILABLE" && !c.disabled).length,
    occupied: compartments.filter((c) => c.status === "OCCUPIED").length,
    reserved: compartments.filter((c) => c.status === "RESERVED").length,
    fault: compartments.filter((c) => c.status === "FAULT" || c.disabled).length,
    total: compartments.length,
    availability: availability(compartments),
    distanceMiles: origin ? Number(haversineMiles(origin.lat, origin.lng, locker.lat, locker.lng).toFixed(1)) : undefined,
  };
}

export const lockerService = {
  list(query?: { q?: string; lat?: number; lng?: number; size?: CompartmentSize; status?: LockerStatus }) {
    const store = getStore();
    const origin = query?.lat !== undefined && query?.lng !== undefined ? { lat: query.lat, lng: query.lng } : undefined;
    return store.lockers
      .map((locker) => toSummary(locker, origin))
      .filter((locker) => {
        if (query?.status && locker.status !== query.status) return false;
        if (query?.size && locker.availability[query.size] === 0) return false;
        if (query?.q) {
          const hay = `${locker.name} ${locker.location} ${locker.postcode} ${locker.city}`.toLowerCase();
          if (!hay.includes(query.q.toLowerCase())) return false;
        }
        return true;
      })
      .sort((a, b) => (a.distanceMiles ?? 99) - (b.distanceMiles ?? 99));
  },

  get(id: string) {
    return getStore().lockers.find((locker) => locker.id === id || locker.slug === id);
  },

  getSummary(id: string, origin?: { lat: number; lng: number }) {
    const locker = this.get(id);
    return locker ? toSummary(locker, origin) : undefined;
  },

  reserveCompartment(lockerId: string, size: CompartmentSize, bookingId: string) {
    const locker = this.get(lockerId);
    if (!locker) throw new Error("Locker not found");
    if (locker.status === "OFFLINE" || locker.status === "MAINTENANCE") {
      throw new Error("Locker is not accepting reservations");
    }
    const compartment = locker.compartments.find((c) => c.size === size && c.status === "AVAILABLE" && !c.disabled);
    if (!compartment) throw new Error(`No ${size} compartments available`);
    compartment.status = "RESERVED";
    compartment.bookingId = bookingId;
    locker.updatedAt = new Date().toISOString();
    return compartment;
  },

  occupy(compartmentId: string) {
    const locker = getStore().lockers.find((l) => l.compartments.some((c) => c.id === compartmentId));
    const compartment = locker?.compartments.find((c) => c.id === compartmentId);
    if (!locker || !compartment) throw new Error("Compartment not found");
    compartment.status = "OCCUPIED";
    compartment.lastClosedAt = new Date().toISOString();
    compartment.doorSensor = "CLOSED";
    return compartment;
  },

  release(compartmentId: string) {
    const locker = getStore().lockers.find((l) => l.compartments.some((c) => c.id === compartmentId));
    const compartment = locker?.compartments.find((c) => c.id === compartmentId);
    if (!locker || !compartment) throw new Error("Compartment not found");
    compartment.status = "AVAILABLE";
    compartment.bookingId = undefined;
    compartment.lastClosedAt = new Date().toISOString();
    compartment.doorSensor = "CLOSED";
    return compartment;
  },

  setCompartmentStatus(compartmentId: string, status: Compartment["status"], disabled?: boolean) {
    const locker = getStore().lockers.find((l) => l.compartments.some((c) => c.id === compartmentId));
    const compartment = locker?.compartments.find((c) => c.id === compartmentId);
    if (!locker || !compartment) throw new Error("Compartment not found");
    compartment.status = status;
    if (disabled !== undefined) compartment.disabled = disabled;
    locker.updatedAt = new Date().toISOString();
    return compartment;
  },

  setLockerStatus(lockerId: string, status: LockerStatus) {
    const locker = this.get(lockerId);
    if (!locker) throw new Error("Locker not found");
    locker.status = status;
    locker.updatedAt = new Date().toISOString();
    if (status === "MAINTENANCE") locker.hours = "Closed for service";
    return locker;
  },

  heartbeat(lockerId: string) {
    const locker = this.get(lockerId);
    if (!locker) throw new Error("Locker not found");
    locker.lastHeartbeat = new Date().toISOString();
    locker.lastSync = new Date().toISOString();
    locker.networkStatus = "CONNECTED";
    locker.connectivity = Math.min(99, locker.connectivity + 8);
    return locker;
  },
};
