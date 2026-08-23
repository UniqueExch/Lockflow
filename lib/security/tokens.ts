import { generateId } from "@/lib/utils";
import { signPayload, verifySignature } from "@/lib/security/hash";
import type { QrPurpose } from "@/types";

export interface SecureTokenClaims {
  jti: string;
  purpose: QrPurpose;
  parcelId: string;
  lockerId?: string;
  exp: number;
}

export function createSecureToken(claims: Omit<SecureTokenClaims, "jti" | "exp">, ttlMs = 1000 * 60 * 60 * 24) {
  const full: SecureTokenClaims = {
    ...claims,
    jti: generateId("TOK"),
    exp: Date.now() + ttlMs,
  };
  const payload = Buffer.from(JSON.stringify(full)).toString("base64url");
  const signature = signPayload(payload);
  return { token: `${payload}.${signature}`, claims: full };
}

export function readSecureToken(token: string): SecureTokenClaims | null {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  if (!verifySignature(payload, signature)) return null;
  try {
    const claims = JSON.parse(Buffer.from(payload, "base64url").toString()) as SecureTokenClaims;
    if (claims.exp < Date.now()) return null;
    return claims;
  } catch {
    return null;
  }
}
