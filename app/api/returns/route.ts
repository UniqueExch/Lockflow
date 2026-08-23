import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { generateQrDataUrl } from "@/lib/qr/generate";
import { parcelService } from "@/lib/services/parcel-service";
import { returnSchema } from "@/lib/validations/booking";

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const body = returnSchema.parse(await request.json());
    const result = await parcelService.createReturn(user.id, body.originalParcelId, body.lockerId);
    return jsonOk({
      ...result,
      qrImage: await generateQrDataUrl(result.qr.token),
    });
  } catch (error) {
    return handleError(error);
  }
}
