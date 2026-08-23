import { getStore } from "@/lib/store/demo-store";
import { Card } from "@/components/ui/card";

export default function UsersPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Users</h1>
      <div className="mt-6 space-y-3">
        {getStore().users.map((u) => (
          <Card key={u.id} className="p-4">
            <p className="font-medium">{u.name}</p>
            <p className="text-sm text-muted">{u.email} · {u.role}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
