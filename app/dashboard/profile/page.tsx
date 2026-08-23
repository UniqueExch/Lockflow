import { ProfileForm } from "@/components/dashboard/profile-form";
import { getSessionUser } from "@/lib/auth/session";
import { getStore } from "@/lib/store/demo-store";

export default async function ProfilePage() {
  const session = await getSessionUser();
  const user = getStore().users.find((u) => u.id === session?.id);
  if (!user) return null;
  return (
    <div>
      <h1 className="text-3xl font-semibold">Profile</h1>
      <ProfileForm user={user} />
    </div>
  );
}
