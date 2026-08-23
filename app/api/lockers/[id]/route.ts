import { lockerService } from "@/lib/services/locker-service";
import { handleError, jsonError, jsonOk } from "@/lib/api/http";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const locker = lockerService.get(id);
    if (!locker) return jsonError("Locker not found", 404);
    return jsonOk({
      locker,
      summary: lockerService.getSummary(id),
    });
  } catch (error) {
    return handleError(error);
  }
}
