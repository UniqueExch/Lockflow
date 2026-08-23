import { requireUser } from "@/lib/auth/session";
import { handleError, jsonOk } from "@/lib/api/http";
import { getStore } from "@/lib/store/demo-store";
import { profileSchema } from "@/lib/validations/booking";

export async function GET() {
  try {
    const session = await requireUser();
    const user = getStore().users.find((u) => u.id === session.id);
    return jsonOk({ session, user });
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireUser();
    const body = profileSchema.parse(await request.json());
    const user = getStore().users.find((u) => u.id === session.id);
    if (user) {
      user.name = body.name;
      user.phone = body.phone;
      user.email = body.email;
      user.preferences.email = body.emailAlerts;
      user.preferences.sms = body.smsAlerts;
      user.preferences.push = body.pushAlerts;
      user.updatedAt = new Date().toISOString();
    }
    return jsonOk(user);
  } catch (error) {
    return handleError(error);
  }
}
