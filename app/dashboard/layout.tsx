import { redirect } from "next/navigation";
import { CustomerShell } from "@/components/dashboard/app-shell";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/dashboard");
  return <CustomerShell>{children}</CustomerShell>;
}
