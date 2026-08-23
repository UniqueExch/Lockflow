import { generateId, generatePin } from "@/lib/utils";
import { createSecureToken } from "@/lib/security/tokens";
import { getStore } from "@/lib/store/demo-store";
import { iotService } from "@/lib/iot/iot-service";
import { lockerService } from "@/lib/services/locker-service";
import { notificationService } from "@/lib/services/notification-service";
import { trackingService } from "@/lib/services/tracking-service";
import type { AccessCode, Parcel, QrToken } from "@/types";

function codesFor(parcelId: string) {
  const store = getStore();
  return {
    access: store.accessCodes.filter((c) => c.parcelId === parcelId),
    qr: store.qrCodes.filter((q) => q.parcelId === parcelId),
  };
}

export const parcelService = {
  list(userId?: string) {
    const store = getStore();
    const user = store.users.find((u) => u.id === userId);
    if (!userId) return store.parcels;
    return store.parcels.filter(
      (p) => p.senderId === userId || p.recipientEmail === user?.email,
    );
  },

  get(id: string) {
    const store = getStore();
    return (
      store.parcels.find((p) => p.id === id || p.trackingNumber.toLowerCase() === id.toLowerCase()) ??
      undefined
    );
  },

  detail(id: string) {
    const parcel = this.get(id);
    if (!parcel) return undefined;
    const store = getStore();
    const origin = lockerService.get(parcel.originLockerId);
    const destination = parcel.destinationLockerId ? lockerService.get(parcel.destinationLockerId) : undefined;
    const { access, qr } = codesFor(parcel.id);
    return {
      parcel,
      origin,
      destination,
      events: trackingService.history(parcel.id),
      accessCodes: access,
      qrCodes: qr,
      payment: store.payments.find((p) => p.parcelId === parcel.id),
    };
  },

  async openForCollection(parcelId: string, actorId: string, pin?: string, token?: string) {
    const detail = this.detail(parcelId);
    if (!detail) throw new Error("Parcel not found");
    const { parcel, destination, accessCodes, qrCodes } = detail;
    if (parcel.status !== "READY_FOR_COLLECTION" && parcel.status !== "ARRIVED") {
      throw new Error("Parcel is not ready for collection");
    }
    const collectionCode = accessCodes.find((c) => c.type === "COLLECTION");
    const collectionQr = qrCodes.find((q) => q.purpose === "COLLECTION");
    const pinOk = pin && collectionCode?.code === pin;
    const tokenOk = token && collectionQr?.token === token;
    if (!pinOk && !tokenOk) throw new Error("Access denied");
    if (collectionCode?.expiresAt && new Date(collectionCode.expiresAt).getTime() < Date.now()) {
      throw new Error("Collection code has expired");
    }

    const lockerId = parcel.destinationLockerId ?? parcel.originLockerId;
    const result = await iotService.sendCommand({
      lockerId,
      compartmentId: parcel.destinationCompartmentId ?? parcel.originCompartmentId,
      command: "OPEN_DOOR",
      actorId,
    });

    const compartmentId = parcel.destinationCompartmentId ?? parcel.originCompartmentId;
    if (compartmentId) {
      lockerService.setCompartmentStatus(compartmentId, "OPEN");
    }

    trackingService.add(
      parcel,
      "COLLECTED",
      "Authorised collection confirmed by locker controller.",
      destination?.name ?? "Destination",
    );
    if (compartmentId) {
      setTimeout(() => lockerService.release(compartmentId), 800);
    }
    if (collectionCode) collectionCode.usedAt = new Date().toISOString();
    if (collectionQr) collectionQr.usedAt = new Date().toISOString();

    await notificationService.dispatch({
      userId: parcel.senderId,
      event: "PARCEL_COLLECTED",
      title: "Parcel collected",
      body: `${parcel.trackingNumber} was collected successfully.`,
    });

    return { parcel, iot: result };
  },

  async dropOff(parcelId: string, actorId: string, pin?: string) {
    const detail = this.detail(parcelId);
    if (!detail) throw new Error("Parcel not found");
    const drop = detail.accessCodes.find((c) => c.type === "DROP_OFF" || c.type === "RETURN");
    if (pin && drop && drop.code !== pin) throw new Error("Drop-off code is invalid");
    const compartmentId = detail.parcel.originCompartmentId;
    if (!compartmentId) throw new Error("No reserved compartment");
    await iotService.sendCommand({
      lockerId: detail.parcel.originLockerId,
      compartmentId,
      command: "OPEN_DOOR",
      actorId,
    });
    lockerService.occupy(compartmentId);
    trackingService.add(
      detail.parcel,
      detail.parcel.status.startsWith("RETURN") ? "RETURN_RECEIVED" : "DROPPED_OFF",
      "Drop-off confirmed by door sensor.",
      detail.origin?.name ?? "Origin locker",
    );
    if (drop) drop.usedAt = new Date().toISOString();
    await notificationService.dispatch({
      userId: detail.parcel.senderId,
      event: "PARCEL_DROPPED_OFF",
      title: "Parcel dropped off",
      body: `${detail.parcel.trackingNumber} is now inside the locker network.`,
    });
    return detail.parcel;
  },

  async createReturn(userId: string, originalParcelId: string, lockerId: string) {
    const store = getStore();
    const original = this.get(originalParcelId);
    if (!original) throw new Error("Original parcel not found");
    const locker = lockerService.get(lockerId);
    if (!locker) throw new Error("Locker not found");
    const bookingId = generateId("BKG");
    const parcelId = generateId("PCL");
    const createdAt = new Date().toISOString();
    const compartment = lockerService.reserveCompartment(lockerId, original.size, bookingId);
    const parcel: Parcel = {
      id: parcelId,
      trackingNumber: `LF${generateId("R").replace("R-", "").slice(0, 7)}`,
      bookingId,
      senderId: userId,
      recipientName: "Original merchant",
      recipientEmail: "returns@lockflow.demo",
      recipientPhone: "+44 7700 900000",
      originLockerId: lockerId,
      destinationType: "BUSINESS",
      destinationAddress: "LOCKFLOW merchant returns hub",
      size: original.size,
      speed: "STANDARD",
      status: "LOCKER_RESERVED",
      originCompartmentId: compartment.id,
      pricePence: 0,
      estimatedArrival: new Date(Date.now() + 36 * 60 * 60 * 1000).toISOString(),
      notes: `Return of ${original.trackingNumber}`,
      createdAt,
      updatedAt: createdAt,
    };
    store.parcels.unshift(parcel);
    store.bookings.unshift({
      id: bookingId,
      reference: parcel.trackingNumber,
      userId,
      parcelId,
      createdAt,
      updatedAt: createdAt,
    });
    const access: AccessCode = {
      id: generateId("AC"),
      type: "RETURN",
      parcelId,
      code: generatePin(),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      createdAt,
    };
    const token = createSecureToken({ purpose: "RETURN", parcelId, lockerId });
    const qr: QrToken = {
      id: generateId("QR"),
      purpose: "RETURN",
      parcelId,
      token: token.token,
      expiresAt: access.expiresAt,
      createdAt,
    };
    store.accessCodes.push(access);
    store.qrCodes.push(qr);
    trackingService.add(parcel, "BOOKED", `Return created for ${original.trackingNumber}.`, locker.name);
    trackingService.add(parcel, "LOCKER_RESERVED", `Drop-off reserved at ${compartment.label}.`, locker.name);
    return { parcel, access, qr, locker, compartment };
  },
};
