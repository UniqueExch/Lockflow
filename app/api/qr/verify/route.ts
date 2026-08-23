import { handleError, jsonError, jsonOk } from "@/lib/api/http";
import { readSecureToken } from "@/lib/security/tokens";
import { parcelService } from "@/lib/services/parcel-service";
import { z } from "zod";

export async function POST(request: Request) {
  try {
    const body = z.object({ token: z.string().min(10) }).parse(await request.json());
    const claims = readSecureToken(body.token);
    if (!claims) return jsonError("This code is invalid or has expired", 401);
    const detail = parcelService.detail(claims.parcelId);
    if (!detail) return jsonError("Linked parcel no longer exists", 404);
    return jsonOk({
      purpose: claims.purpose,
      parcelId: claims.parcelId,
      lockerId: claims.lockerId,
      expiresAt: new Date(claims.exp).toISOString(),
      trackingNumber: detail.parcel.trackingNumber,
    });
  } catch (error) {
    return handleError(error);
  }
}
