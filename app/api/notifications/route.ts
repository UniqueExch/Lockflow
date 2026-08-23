import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { notificationService } from "@/lib/services/notification-service";
import { getStore } from "@/lib/store/demo-store";
import { z } from "zod";

export async function GET() {
  try {
    const user = await requireUser();
    return jsonOk(notificationService.list(user.id));
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const user = await requireUser();
    const body = z.object({ id: z.string() }).parse(await request.json());
    return jsonOk(notificationService.markRead(body.id, user.id));
  } catch (error) {
    return handleError(error);
  }
}

export async function PUT(request: Request) {
  try {
    const user = await requireUser();
    const body = z
      .object({
        email: z.boolean(),
        sms: z.boolean(),
        push: z.boolean(),
      })
      .parse(await request.json());
    const stored = getStore().users.find((u) => u.id === user.id);
    if (stored) {
      stored.preferences.email = body.email;
      stored.preferences.sms = body.sms;
      stored.preferences.push = body.push;
    }
    return jsonOk(stored?.preferences);
  } catch (error) {
    return handleError(error);
  }
}
