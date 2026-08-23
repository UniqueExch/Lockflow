import { z } from "zod";
import { requireUser } from "@/lib/auth/session";
import { handleError, jsonError, jsonOk } from "@/lib/api/http";
import { iotService } from "@/lib/iot/iot-service";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";
import { generateId } from "@/lib/utils";

const schema = z.object({
  command: z.enum(["OPEN_DOOR", "DISABLE", "RESTART", "DIAGNOSTIC", "CAMERA_SNAPSHOT", "MAINTENANCE"]),
  compartmentId: z.string().optional(),
});

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await requireUser(["ADMIN", "COURIER"]);
    const { id } = await params;
    const locker = lockerService.get(id);
    if (!locker) return jsonError("Locker not found", 404);
    const body = schema.parse(await request.json());

    if (body.command === "MAINTENANCE") {
      lockerService.setLockerStatus(id, "MAINTENANCE");
    }
    if (body.command === "RESTART") {
      lockerService.heartbeat(id);
      locker.status = "ONLINE";
      locker.networkStatus = "CONNECTED";
    }
    if (body.command === "DISABLE" && body.compartmentId) {
      lockerService.setCompartmentStatus(body.compartmentId, "MAINTENANCE", true);
    }
    if (body.command === "OPEN_DOOR" && body.compartmentId) {
      lockerService.setCompartmentStatus(body.compartmentId, "OPEN");
    }

    const result = await iotService.sendCommand({
      lockerId: id,
      compartmentId: body.compartmentId,
      command: body.command === "MAINTENANCE" ? "DIAGNOSTIC" : body.command,
      actorId: user.id,
    });

    getStore().auditLogs.unshift({
      id: generateId("AUD"),
      actorId: user.id,
      action: `LOCKER_${body.command}`,
      entity: "Locker",
      entityId: id,
      metadata: { compartmentId: body.compartmentId },
      createdAt: new Date().toISOString(),
    });

    return jsonOk({ locker: lockerService.get(id), iot: result });
  } catch (error) {
    return handleError(error);
  }
}
