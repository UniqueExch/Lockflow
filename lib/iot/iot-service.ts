import { generateId } from "@/lib/utils";
import { getStore } from "@/lib/store/demo-store";
import type { IotCommandResult, LockerEventType } from "@/types";

/**
 * Hardware commands never originate in the browser.
 * Cloud backend → IoT gateway → locker controller → lock / sensors.
 */
export const iotService = {
  async sendCommand(input: {
    lockerId: string;
    compartmentId?: string;
    command: "OPEN_DOOR" | "DISABLE" | "RESTART" | "DIAGNOSTIC" | "CAMERA_SNAPSHOT";
    actorId: string;
  }): Promise<IotCommandResult> {
    const store = getStore();
    const commandId = generateId("CMD");
    const createdAt = new Date().toISOString();

    store.lockerEvents.unshift({
      id: generateId("EVT"),
      lockerId: input.lockerId,
      compartmentId: input.compartmentId,
      type: "COMMAND_SENT",
      message: `${input.command} queued via IoT gateway (simulation).`,
      payload: { commandId, actorId: input.actorId, protocol: "MQTT" },
      createdAt,
    });

    await new Promise((resolve) => setTimeout(resolve, 350));

    const ackType: LockerEventType = input.command === "OPEN_DOOR" ? "DOOR_OPENED" : "COMMAND_ACK";
    store.lockerEvents.unshift({
      id: generateId("EVT"),
      lockerId: input.lockerId,
      compartmentId: input.compartmentId,
      type: ackType,
      message: `${input.command} acknowledged by locker controller.`,
      payload: { commandId, simulated: true },
      createdAt: new Date().toISOString(),
    });

    return {
      accepted: true,
      simulated: true,
      commandId,
      gateway: "IOT_GATEWAY",
      protocol: "MQTT",
      message: "Command delivered to simulated locker controller.",
      confirmedAt: new Date().toISOString(),
    };
  },
};
