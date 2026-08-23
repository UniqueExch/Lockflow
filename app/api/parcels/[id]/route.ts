import { handleError, jsonError, jsonOk } from "@/lib/api/http";
import { generateQrDataUrl } from "@/lib/qr/generate";
import { parcelService } from "@/lib/services/parcel-service";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const detail = parcelService.detail(id);
    if (!detail) return jsonError("Parcel not found", 404);
    const images = await Promise.all(
      detail.qrCodes.map(async (qr) => ({
        ...qr,
        image: await generateQrDataUrl(qr.token),
      })),
    );
    return jsonOk({ ...detail, qrCodes: images });
  } catch (error) {
    return handleError(error);
  }
}
