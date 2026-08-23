import { lockerService } from "@/lib/services/locker-service";
import { handleError, jsonOk } from "@/lib/api/http";
import type { CompartmentSize, LockerStatus } from "@/types";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const lat = searchParams.get("lat");
    const lng = searchParams.get("lng");
    const lockers = lockerService.list({
      q: searchParams.get("q") ?? undefined,
      size: (searchParams.get("size") as CompartmentSize | null) ?? undefined,
      status: (searchParams.get("status") as LockerStatus | null) ?? undefined,
      lat: lat ? Number(lat) : undefined,
      lng: lng ? Number(lng) : undefined,
    });
    return jsonOk(lockers);
  } catch (error) {
    return handleError(error);
  }
}
