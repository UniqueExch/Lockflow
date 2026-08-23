import { NextResponse } from "next/server";
import { isDemoMode } from "@/config/env";

export function jsonOk<T>(data: T, init?: number) {
  return NextResponse.json({ ok: true, demo: isDemoMode(), data }, { status: init ?? 200 });
}

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ ok: false, demo: isDemoMode(), error: message }, { status });
}

export function handleError(error: unknown) {
  const message = error instanceof Error ? error.message : "Unexpected error";
  const status = (error as { status?: number }).status ?? 400;
  return jsonError(message, status);
}
