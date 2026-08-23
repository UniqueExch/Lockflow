import { jsonOk } from "@/lib/api/http";
import { quotePrice } from "@/lib/services/pricing";
import type { CompartmentSize, DeliverySpeed, DestinationType } from "@/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const size = (searchParams.get("size") ?? "M") as CompartmentSize;
  const speed = (searchParams.get("speed") ?? "STANDARD") as DeliverySpeed;
  const destinationType = (searchParams.get("destinationType") ?? "LOCKER") as DestinationType;
  return jsonOk({
    size,
    speed,
    destinationType,
    pricePence: quotePrice(size, speed, destinationType),
  });
}
