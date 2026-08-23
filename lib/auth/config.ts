import NextAuth, { type NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { getStore } from "@/lib/store/demo-store";
import { verifyPassword } from "@/lib/security/hash";
import { loginSchema } from "@/lib/validations/booking";

export const authConfig = {
  trustHost: true,
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60 * 12,
  },
  providers: [
    Credentials({
      name: "Demo credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const user = getStore().users.find((u) => u.email.toLowerCase() === parsed.data.email.toLowerCase());
        if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) return null;
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          avatarInitials: user.avatarInitials,
        };
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.avatarInitials = (user as { avatarInitials?: string }).avatarInitials;
        token.sub = user.id;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? "";
        session.user.role = (token.role as string) ?? "CUSTOMER";
        session.user.avatarInitials = (token.avatarInitials as string) ?? "LF";
      }
      return session;
    },
  },
} satisfies NextAuthConfig;

export const { handlers, auth, signIn, signOut } = NextAuth(authConfig);
