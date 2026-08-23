import {
  createAnalytics,
  createCouriers,
  createDemoTransactions,
  createHostLocations,
  createLockers,
  createUsers,
} from "@/lib/store/seed";
import type {
  AccessCode,
  AnalyticsSnapshot,
  AuditLog,
  Booking,
  Courier,
  HostLocation,
  Locker,
  LockerEvent,
  MaintenanceTicket,
  Notification,
  Parcel,
  Payment,
  QrToken,
  TrackingEvent,
  User,
} from "@/types";

export interface DemoStore {
  users: User[];
  couriers: Courier[];
  lockers: Locker[];
  parcels: Parcel[];
  bookings: Booking[];
  payments: Payment[];
  trackingEvents: TrackingEvent[];
  accessCodes: AccessCode[];
  qrCodes: QrToken[];
  notifications: Notification[];
  lockerEvents: LockerEvent[];
  tickets: MaintenanceTicket[];
  hosts: HostLocation[];
  auditLogs: AuditLog[];
  analytics: Record<AnalyticsSnapshot["range"], AnalyticsSnapshot>;
}

function createSeededStore(): DemoStore {
  const tx = createDemoTransactions();
  return {
    users: createUsers(),
    couriers: createCouriers(),
    lockers: createLockers(),
    hosts: createHostLocations(),
    analytics: createAnalytics(),
    ...tx,
  };
}

const globalForStore = globalThis as unknown as { lockflowStore?: DemoStore };

export function getStore(): DemoStore {
  if (!globalForStore.lockflowStore) {
    globalForStore.lockflowStore = createSeededStore();
  }
  return globalForStore.lockflowStore;
}

export function resetStore() {
  globalForStore.lockflowStore = createSeededStore();
  return globalForStore.lockflowStore;
}
