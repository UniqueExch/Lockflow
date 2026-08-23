export type UserRole = "CUSTOMER" | "BUSINESS" | "ADMIN" | "COURIER" | "HOST";

export type LockerStatus = "ONLINE" | "WARNING" | "OFFLINE" | "MAINTENANCE";
export type LockerPlacement = "INDOOR" | "OUTDOOR";
export type LockerType = "STANDARD" | "REFRIGERATED" | "MIXED" | "CAMPUS" | "HOSPITAL";

export type CompartmentSize = "XS" | "S" | "M" | "L" | "XL";
export type CompartmentStatus =
  | "AVAILABLE"
  | "RESERVED"
  | "OCCUPIED"
  | "OPEN"
  | "FAULT"
  | "MAINTENANCE";

export type DestinationType = "LOCKER" | "HOME" | "BUSINESS";
export type DeliverySpeed = "STANDARD" | "EXPRESS" | "SAME_DAY";

export type ParcelStatus =
  | "BOOKED"
  | "LOCKER_RESERVED"
  | "DROPPED_OFF"
  | "IN_TRANSIT"
  | "ARRIVED"
  | "READY_FOR_COLLECTION"
  | "COLLECTED"
  | "FAILED"
  | "RETURN_RECEIVED"
  | "RETURN_IN_TRANSIT"
  | "RETURN_DELIVERED";

export type PaymentStatus = "PENDING" | "COMPLETED" | "FAILED" | "REFUNDED";
export type PaymentMethod = "CARD" | "INVOICE" | "WALLET";

export type AccessCodeType = "DROP_OFF" | "COLLECTION" | "RETURN" | "LOCKER_AUTH" | "COURIER";
export type QrPurpose = "DROP_OFF" | "COLLECTION" | "RETURN" | "LOCKER_AUTH";

export type NotificationChannel = "EMAIL" | "SMS" | "PUSH";
export type NotificationEvent =
  | "BOOKING_CONFIRMED"
  | "PARCEL_DROPPED_OFF"
  | "PARCEL_DISPATCHED"
  | "PARCEL_ARRIVED"
  | "PARCEL_READY"
  | "COLLECTION_REMINDER"
  | "LOCKER_EXPIRY"
  | "PARCEL_COLLECTED"
  | "DELIVERY_FAILED"
  | "LOCKER_MAINTENANCE";

export type MaintenanceSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type MaintenanceStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED";

export type LockerEventType =
  | "HEARTBEAT"
  | "DOOR_OPENED"
  | "DOOR_CLOSED"
  | "COMMAND_SENT"
  | "COMMAND_ACK"
  | "TAMPER"
  | "TEMPERATURE"
  | "NETWORK"
  | "SCAN"
  | "DIAGNOSTIC";

export interface NotificationPreferences {
  email: boolean;
  sms: boolean;
  push: boolean;
  events: Record<NotificationEvent, boolean>;
}

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  phone: string;
  company?: string;
  avatarInitials: string;
  createdAt: string;
  updatedAt: string;
  preferences: NotificationPreferences;
}

export interface Courier {
  id: string;
  userId: string;
  name: string;
  callSign: string;
  vehicle: string;
  zone: string;
  status: "AVAILABLE" | "ON_ROUTE" | "OFF_DUTY";
  createdAt: string;
  updatedAt: string;
}

export interface Compartment {
  id: string;
  lockerId: string;
  label: string;
  size: CompartmentSize;
  status: CompartmentStatus;
  bookingId?: string;
  lastOpenedAt?: string;
  lastClosedAt?: string;
  temperatureC: number;
  doorSensor: "CLOSED" | "OPEN" | "UNKNOWN";
  disabled: boolean;
}

export interface Locker {
  id: string;
  slug: string;
  name: string;
  location: string;
  address: string;
  city: string;
  postcode: string;
  lat: number;
  lng: number;
  status: LockerStatus;
  type: LockerType;
  placement: LockerPlacement;
  hours: string;
  accessible: boolean;
  evCharging: boolean;
  refrigerated: boolean;
  firmwareVersion: string;
  lastHeartbeat: string;
  lastSync: string;
  temperatureC: number;
  powerStatus: "MAINS" | "BATTERY" | "UNSTABLE";
  networkStatus: "CONNECTED" | "DEGRADED" | "DISCONNECTED";
  connectivity: number;
  healthScore: number;
  hostLocationId?: string;
  createdAt: string;
  updatedAt: string;
  compartments: Compartment[];
}

export interface AccessCode {
  id: string;
  type: AccessCodeType;
  parcelId: string;
  code: string;
  expiresAt: string;
  usedAt?: string;
  createdAt: string;
}

export interface QrToken {
  id: string;
  purpose: QrPurpose;
  parcelId: string;
  token: string;
  expiresAt: string;
  usedAt?: string;
  createdAt: string;
}

export interface TrackingEvent {
  id: string;
  parcelId: string;
  status: ParcelStatus;
  title: string;
  description: string;
  location: string;
  timestamp: string;
}

export interface Parcel {
  id: string;
  trackingNumber: string;
  bookingId: string;
  senderId: string;
  recipientName: string;
  recipientEmail: string;
  recipientPhone: string;
  originLockerId: string;
  destinationType: DestinationType;
  destinationLockerId?: string;
  destinationAddress?: string;
  size: CompartmentSize;
  speed: DeliverySpeed;
  status: ParcelStatus;
  originCompartmentId?: string;
  destinationCompartmentId?: string;
  pricePence: number;
  estimatedArrival: string;
  collectionDeadline?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  id: string;
  reference: string;
  userId: string;
  parcelId: string;
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  userId: string;
  parcelId: string;
  amountPence: number;
  currency: "GBP";
  status: PaymentStatus;
  method: PaymentMethod;
  last4?: string;
  providerRef: string;
  createdAt: string;
  updatedAt: string;
}

export interface Notification {
  id: string;
  userId: string;
  channel: NotificationChannel;
  event: NotificationEvent;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}

export interface LockerEvent {
  id: string;
  lockerId: string;
  compartmentId?: string;
  type: LockerEventType;
  message: string;
  payload?: Record<string, unknown>;
  createdAt: string;
}

export interface MaintenanceTicket {
  id: string;
  lockerId: string;
  title: string;
  description: string;
  severity: MaintenanceSeverity;
  status: MaintenanceStatus;
  createdAt: string;
  updatedAt: string;
}

export interface HostLocation {
  id: string;
  businessName: string;
  businessType: string;
  address: string;
  postcode: string;
  space: string;
  placement: LockerPlacement;
  hours: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  status: "PENDING" | "APPROVED" | "LIVE";
  createdAt: string;
  updatedAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  action: string;
  entity: string;
  entityId: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarInitials: string;
}

export interface AvailabilityBySize {
  XS: number;
  S: number;
  M: number;
  L: number;
  XL: number;
}

export interface LockerSummary extends Omit<Locker, "compartments"> {
  available: number;
  occupied: number;
  reserved: number;
  fault: number;
  total: number;
  availability: AvailabilityBySize;
  distanceMiles?: number;
}

export interface BookingInput {
  originLockerId: string;
  destinationType: DestinationType;
  destinationLockerId?: string;
  destinationAddress?: string;
  size: CompartmentSize;
  speed: DeliverySpeed;
  senderName: string;
  senderEmail: string;
  senderPhone: string;
  recipientName: string;
  recipientEmail: string;
  recipientPhone: string;
}

export interface BookingConfirmation {
  booking: Booking;
  parcel: Parcel;
  payment: Payment;
  dropOffCode: AccessCode;
  collectionCode: AccessCode;
  dropOffQr: QrToken;
  collectionQr: QrToken;
}

export interface IotCommandResult {
  accepted: boolean;
  simulated: boolean;
  commandId: string;
  gateway: "IOT_GATEWAY";
  protocol: "MQTT" | "REST" | "WS";
  message: string;
  confirmedAt?: string;
}

export interface AnalyticsPoint {
  label: string;
  deliveries: number;
  collections: number;
  revenuePence: number;
  failed: number;
  utilisation: number;
}

export interface AnalyticsSnapshot {
  range: "7d" | "30d" | "90d" | "12m";
  utilisation: number;
  averageCollectionMinutes: number;
  averageDeliveryHours: number;
  revenuePence: number;
  parcelVolume: number;
  failureRate: number;
  returnRate: number;
  peakHour: string;
  peakLocation: string;
  series: AnalyticsPoint[];
  compartmentUtilisation: { size: CompartmentSize; value: number }[];
  geoActivity: { city: string; value: number }[];
}
