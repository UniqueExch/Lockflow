import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { parcelService } from "@/lib/services/parcel-service";
import { z } from "zod";

const schema = z.object({ pin: z.string().optional() });

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser(["CUSTOMER", "BUSINESS", "COURIER", "ADMIN"]);
    const { id } = await params;
    const body = schema.parse(await request.json().catch(() => ({})));
    const parcel = await parcelService.dropOff(id, user.id, body.pin);
    return jsonOk(parcel);
  } catch (error) {
    return handleError(error);
  }
}
