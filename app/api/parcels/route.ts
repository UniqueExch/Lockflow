import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { parcelService } from "@/lib/services/parcel-service";

export async function GET() {
  try {
    const user = await requireUser();
    return jsonOk(parcelService.list(user.role === "ADMIN" ? undefined : user.id));
  } catch (error) {
    return handleError(error);
  }
}
