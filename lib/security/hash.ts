import { createHash, createHmac, timingSafeEqual } from "crypto";
import { appEnv } from "@/config/env";

export function hashPassword(password: string) {
  return createHash("sha256").update(`lockflow:${password}`).digest("hex");
}

export function verifyPassword(password: string, hash: string) {
  const next = hashPassword(password);
  const a = Buffer.from(next);
  const b = Buffer.from(hash);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function signPayload(payload: string) {
  return createHmac("sha256", appEnv.authSecret).update(payload).digest("hex");
}

export function verifySignature(payload: string, signature: string) {
  const expected = signPayload(payload);
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}
