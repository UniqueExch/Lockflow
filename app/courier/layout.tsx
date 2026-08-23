import { redirect } from "next/navigation";
import { CourierShell } from "@/components/courier/courier-shell";
import { getSessionUser } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export default async function CourierLayout({ children }: { children: React.ReactNode }) {
  const user = await getSessionUser();
  if (!user) redirect("/login?next=/courier");
  if (user.role !== "COURIER" && user.role !== "ADMIN") redirect("/dashboard");
  return <CourierShell>{children}</CourierShell>;
}
