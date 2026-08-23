import { isDemoMode } from "@/config/env";
import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Settings</h1>
      <Card className="mt-6 p-6 text-sm">
        <p>Demo mode: {isDemoMode() ? "on" : "off"}</p>
        <p className="mt-2 text-muted">Swap lockerService, paymentService, notificationService and iotService implementations when PostgreSQL, Stripe, MQTT and SMS providers are connected. Secrets stay in environment variables.</p>
      </Card>
    </div>
  );
}
