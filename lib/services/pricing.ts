import type { CompartmentSize, DeliverySpeed } from "@/types";

const sizeBase: Record<CompartmentSize, number> = {
  XS: 290,
  S: 390,
  M: 490,
  L: 690,
  XL: 890,
};

const speedMultiplier: Record<DeliverySpeed, number> = {
  STANDARD: 1,
  EXPRESS: 1.4,
  SAME_DAY: 1.8,
};

export function quotePrice(size: CompartmentSize, speed: DeliverySpeed, destinationType: "LOCKER" | "HOME" | "BUSINESS") {
  const dest = destinationType === "LOCKER" ? 0 : 180;
  return Math.round(sizeBase[size] * speedMultiplier[speed] + dest);
}
