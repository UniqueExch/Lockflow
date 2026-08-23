import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { bookingService } from "@/lib/services/booking-service";
import { generateQrDataUrl } from "@/lib/qr/generate";
import { bookingSchema } from "@/lib/validations/booking";
import { rateLimit } from "@/lib/security/rate-limit";
import { jsonError } from "@/lib/api/http";

export async function POST(request: Request) {
  try {
    const user = await requireUser();
    const limited = rateLimit(`booking:${user.id}`, 12);
    if (!limited.success) return jsonError("Too many booking attempts. Try again shortly.", 429);
    const body = bookingSchema.parse(await request.json());
    const confirmation = await bookingService.create(user.id, body, body.cardNumber);
    const [dropOffQrImage, collectionQrImage] = await Promise.all([
      generateQrDataUrl(confirmation.dropOffQr.token),
      generateQrDataUrl(confirmation.collectionQr.token),
    ]);
    return jsonOk({
      ...confirmation,
      dropOffQrImage,
      collectionQrImage,
    });
  } catch (error) {
    return handleError(error);
  }
}
