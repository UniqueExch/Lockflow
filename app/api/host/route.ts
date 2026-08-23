import { handleError, jsonOk } from "@/lib/api/http";
import { getStore } from "@/lib/store/demo-store";
import { generateId } from "@/lib/utils";
import { hostSchema } from "@/lib/validations/booking";

export async function POST(request: Request) {
  try {
    const body = hostSchema.parse(await request.json());
    const createdAt = new Date().toISOString();
    const host = {
      id: generateId("HST"),
      ...body,
      status: "PENDING" as const,
      createdAt,
      updatedAt: createdAt,
    };
    getStore().hosts.unshift(host);
    return jsonOk(host);
  } catch (error) {
    return handleError(error);
  }
}
