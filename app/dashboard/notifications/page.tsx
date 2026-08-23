import { getSessionUser } from "@/lib/auth/session";
import { notificationService } from "@/lib/services/notification-service";
import { Card } from "@/components/ui/card";

export default async function NotificationsPage() {
  const user = await getSessionUser();
  const notes = user ? notificationService.list(user.id) : [];
  return (
    <div>
      <h1 className="text-3xl font-semibold">Notifications</h1>
      <div className="mt-6 space-y-3">
        {notes.map((n) => (
          <Card key={n.id} className="p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-muted">{n.channel} · {n.event}</p>
            <p className="mt-1 font-medium">{n.title}</p>
            <p className="text-sm text-muted">{n.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
