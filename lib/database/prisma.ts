/**
 * Production Prisma client entrypoint.
 * Demo mode uses the in-memory store. Connect PostgreSQL, run `prisma generate`,
 * then swap service implementations to this client.
 */
export async function getPrisma() {
  if (!process.env.DATABASE_URL) return null;
  return null;
}
