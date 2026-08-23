import { generateId } from "@/lib/utils";
import { getStore } from "@/lib/store/demo-store";
import type { Parcel, ParcelStatus, TrackingEvent } from "@/types";

const titles: Record<ParcelStatus, string> = {
  BOOKED: "Booked",
  LOCKER_RESERVED: "Locker reserved",
  DROPPED_OFF: "Parcel dropped off",
  IN_TRANSIT: "In transit",
  ARRIVED: "Arrived at locker",
  READY_FOR_COLLECTION: "Ready for collection",
  COLLECTED: "Collected",
  FAILED: "Delivery failed",
  RETURN_RECEIVED: "Return received",
  RETURN_IN_TRANSIT: "Return in transit",
  RETURN_DELIVERED: "Return delivered",
};

export const trackingService = {
  history(parcelId: string) {
    return getStore()
      .trackingEvents.filter((e) => e.parcelId === parcelId)
      .sort((a, b) => a.timestamp.localeCompare(b.timestamp));
  },

  add(parcel: Parcel, status: ParcelStatus, description: string, location: string) {
    const event: TrackingEvent = {
      id: generateId("TRK"),
      parcelId: parcel.id,
      status,
      title: titles[status],
      description,
      location,
      timestamp: new Date().toISOString(),
    };
    getStore().trackingEvents.push(event);
    parcel.status = status;
    parcel.updatedAt = event.timestamp;
    return event;
  },

  advance(parcel: Parcel) {
    const path: ParcelStatus[] = parcel.status.startsWith("RETURN")
      ? ["RETURN_RECEIVED", "RETURN_IN_TRANSIT", "RETURN_DELIVERED"]
      : ["BOOKED", "LOCKER_RESERVED", "DROPPED_OFF", "IN_TRANSIT", "ARRIVED", "READY_FOR_COLLECTION", "COLLECTED"];
    const index = path.indexOf(parcel.status);
    const next = path[index + 1];
    if (!next) return parcel;
    this.add(parcel, next, `Status advanced to ${titles[next]}.`, parcel.destinationAddress ?? "LOCKFLOW network");
    return parcel;
  },
};
