import { generateId } from "@/lib/utils";
import { getStore } from "@/lib/store/demo-store";
import type { Notification, NotificationChannel, NotificationEvent } from "@/types";

export const notificationService = {
  list(userId: string) {
    return getStore().notifications.filter((n) => n.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  markRead(id: string, userId: string) {
    const item = getStore().notifications.find((n) => n.id === id && n.userId === userId);
    if (item) item.read = true;
    return item;
  },

  async dispatch(input: {
    userId: string;
    event: NotificationEvent;
    title: string;
    body: string;
    channels?: NotificationChannel[];
  }) {
    const store = getStore();
    const user = store.users.find((u) => u.id === input.userId);
    const channels = input.channels ?? (
      [
        user?.preferences.email ? "EMAIL" : null,
        user?.preferences.sms ? "SMS" : null,
        user?.preferences.push ? "PUSH" : null,
      ].filter(Boolean) as NotificationChannel[]
    );
    const created: Notification[] = channels
      .filter(() => user?.preferences.events[input.event] !== false)
      .map((channel) => ({
        id: generateId("NTF"),
        userId: input.userId,
        channel,
        event: input.event,
        title: input.title,
        body: `${input.body} [${channel} simulation]`,
        read: false,
        createdAt: new Date().toISOString(),
      }));
    store.notifications.unshift(...created);
    return created;
  },
};
