import type { UserRole } from "@/types";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: UserRole | string;
      avatarInitials: string;
    };
  }

  interface User {
    role?: UserRole | string;
    avatarInitials?: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    avatarInitials?: string;
  }
}
