import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { analyticsService } from "@/lib/services/analytics-service";
import type { AnalyticsSnapshot } from "@/types";

export async function GET(request: Request) {
  try {
    await requireUser(["ADMIN", "BUSINESS"]);
    const range = (new URL(request.url).searchParams.get("range") ?? "7d") as AnalyticsSnapshot["range"];
    return jsonOk({
      operations: analyticsService.operations(),
      analytics: analyticsService.snapshot(range),
    });
  } catch (error) {
    return handleError(error);
  }
}
