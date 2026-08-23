import { generateQrDataUrl } from "@/lib/qr/generate";
import { parcelService } from "@/lib/services/parcel-service";

export async function getParcelView(id: string) {
  const detail = parcelService.detail(id);
  if (!detail) return null;
  const qrCodes = await Promise.all(
    detail.qrCodes.map(async (qr) => ({
      ...qr,
      image: await generateQrDataUrl(qr.token),
    })),
  );
  return { ...detail, qrCodes };
}
