import { generateId, generatePin } from "@/lib/utils";
import { createSecureToken } from "@/lib/security/tokens";
import { getStore } from "@/lib/store/demo-store";
import { lockerService } from "@/lib/services/locker-service";
import { notificationService } from "@/lib/services/notification-service";
import { paymentService } from "@/lib/services/payment-service";
import { quotePrice } from "@/lib/services/pricing";
import { trackingService } from "@/lib/services/tracking-service";
import type { BookingConfirmation, BookingInput } from "@/types";

export const bookingService = {
  async create(userId: string, input: BookingInput, cardNumber?: string): Promise<BookingConfirmation> {
    const store = getStore();
    const origin = lockerService.get(input.originLockerId);
    if (!origin) throw new Error("Origin locker not found");
    if (input.destinationType === "LOCKER" && !input.destinationLockerId) {
      throw new Error("Destination locker is required");
    }
    if (input.destinationType !== "LOCKER" && !input.destinationAddress) {
      throw new Error("Destination address is required");
    }

    const parcelId = generateId("PCL");
    const bookingId = generateId("BKG");
    const trackingNumber = `LF${generateId("X").replace("X-", "").slice(0, 7)}`;
    const pricePence = quotePrice(input.size, input.speed, input.destinationType);
    const createdAt = new Date().toISOString();
    const hours = input.speed === "SAME_DAY" ? 8 : input.speed === "EXPRESS" ? 24 : 48;

    const originCompartment = lockerService.reserveCompartment(input.originLockerId, input.size, bookingId);
    let destinationCompartmentId: string | undefined;
    if (input.destinationLockerId) {
      destinationCompartmentId = lockerService.reserveCompartment(input.destinationLockerId, input.size, bookingId).id;
    }

    const parcel = {
      id: parcelId,
      trackingNumber,
      bookingId,
      senderId: userId,
      recipientName: input.recipientName,
      recipientEmail: input.recipientEmail,
      recipientPhone: input.recipientPhone,
      originLockerId: input.originLockerId,
      destinationType: input.destinationType,
      destinationLockerId: input.destinationLockerId,
      destinationAddress: input.destinationAddress,
      size: input.size,
      speed: input.speed,
      status: "LOCKER_RESERVED" as const,
      originCompartmentId: originCompartment.id,
      destinationCompartmentId,
      pricePence,
      estimatedArrival: new Date(Date.now() + hours * 60 * 60 * 1000).toISOString(),
      collectionDeadline: new Date(Date.now() + (hours + 48) * 60 * 60 * 1000).toISOString(),
      createdAt,
      updatedAt: createdAt,
    };

    const payment = await paymentService.charge({
      userId,
      parcelId,
      amountPence: pricePence,
      method: "CARD",
      cardNumber,
    });

    const booking = {
      id: bookingId,
      reference: trackingNumber,
      userId,
      parcelId,
      paymentId: payment.id,
      createdAt,
      updatedAt: createdAt,
    };

    const dropOffCode = {
      id: generateId("AC"),
      type: "DROP_OFF" as const,
      parcelId,
      code: generatePin(),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
      createdAt,
    };
    const collectionCode = {
      id: generateId("AC"),
      type: "COLLECTION" as const,
      parcelId,
      code: generatePin(),
      expiresAt: parcel.collectionDeadline,
      createdAt,
    };
    const dropToken = createSecureToken({ purpose: "DROP_OFF", parcelId, lockerId: input.originLockerId });
    const collectToken = createSecureToken({
      purpose: "COLLECTION",
      parcelId,
      lockerId: input.destinationLockerId,
    });
    const dropOffQr = {
      id: generateId("QR"),
      purpose: dropToken.claims.purpose,
      parcelId,
      token: dropToken.token,
      expiresAt: dropOffCode.expiresAt,
      createdAt,
    };
    const collectionQr = {
      id: generateId("QR"),
      purpose: collectToken.claims.purpose,
      parcelId,
      token: collectToken.token,
      expiresAt: collectionCode.expiresAt,
      createdAt,
    };

    store.parcels.unshift(parcel);
    store.bookings.unshift(booking);
    store.accessCodes.push(dropOffCode, collectionCode);
    store.qrCodes.push(dropOffQr, collectionQr);
    store.auditLogs.unshift({
      id: generateId("AUD"),
      actorId: userId,
      action: "BOOKING_CREATED",
      entity: "Booking",
      entityId: bookingId,
      metadata: { trackingNumber },
      createdAt,
    });

    trackingService.add(parcel, "BOOKED", "Booking confirmed and payment captured.", origin.name);
    trackingService.add(parcel, "LOCKER_RESERVED", `Compartment ${originCompartment.label} reserved for drop-off.`, origin.name);

    await notificationService.dispatch({
      userId,
      event: "BOOKING_CONFIRMED",
      title: "Booking confirmed",
      body: `${trackingNumber} is reserved at ${origin.name}. Drop-off code sent separately.`,
    });

    return { booking, parcel, payment, dropOffCode, collectionCode, dropOffQr, collectionQr };
  },
};
