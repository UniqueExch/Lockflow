import { handleError, jsonError, jsonOk } from "@/lib/api/http";
import { parcelService } from "@/lib/services/parcel-service";
import { trackingService } from "@/lib/services/tracking-service";
import { z } from "zod";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const detail = parcelService.detail(id);
    if (!detail) return jsonError("Tracking number not found", 404);
    return jsonOk(detail);
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const parcel = parcelService.get(id);
    if (!parcel) return jsonError("Tracking number not found", 404);
    trackingService.advance(parcel);
    return jsonOk(parcelService.detail(parcel.id));
  } catch (error) {
    return handleError(error);
  }
}

export const schema = z.object({ id: z.string() });
