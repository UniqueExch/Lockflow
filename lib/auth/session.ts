import { auth } from "@/lib/auth/config";
import { getStore } from "@/lib/store/demo-store";
import type { SessionUser } from "@/types";

export async function getSessionUser(): Promise<SessionUser | null> {
  const session = await auth();
  if (!session?.user?.id) return null;
  const stored = getStore().users.find((u) => u.id === session.user.id);
  return {
    id: session.user.id,
    name: session.user.name ?? stored?.name ?? "LOCKFLOW user",
    email: session.user.email ?? stored?.email ?? "",
    role: (stored?.role ?? session.user.role ?? "CUSTOMER") as SessionUser["role"],
    avatarInitials: session.user.avatarInitials ?? stored?.avatarInitials ?? "LF",
  };
}

export async function requireUser(roles?: SessionUser["role"][]) {
  const user = await getSessionUser();
  if (!user) {
    const error = new Error("Authentication required");
    (error as Error & { status: number }).status = 401;
    throw error;
  }
  if (roles && !roles.includes(user.role)) {
    const error = new Error("You do not have access to this resource");
    (error as Error & { status: number }).status = 403;
    throw error;
  }
  return user;
}
