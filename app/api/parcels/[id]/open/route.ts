import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { parcelService } from "@/lib/services/parcel-service";
import { z } from "zod";

const schema = z.object({
  pin: z.string().optional(),
  token: z.string().optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser();
    const { id } = await params;
    const body = schema.parse(await request.json().catch(() => ({})));
    const result = await parcelService.openForCollection(id, user.id, body.pin, body.token);
    return jsonOk(result);
  } catch (error) {
    return handleError(error);
  }
}
