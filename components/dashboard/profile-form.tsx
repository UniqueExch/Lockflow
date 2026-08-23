"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import type { User } from "@/types";

export function ProfileForm({ user }: { user: User }) {
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [emailAlerts, setEmailAlerts] = useState(user.preferences.email);
  const [smsAlerts, setSmsAlerts] = useState(user.preferences.sms);
  const [pushAlerts, setPushAlerts] = useState(user.preferences.push);

  async function save() {
    const res = await fetch("/api/me", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, email, emailAlerts, smsAlerts, pushAlerts }),
    });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error);
    toast.success("Preferences saved");
  }

  return (
    <div className="mt-6 max-w-lg space-y-4">
      <div>
        <Label htmlFor="name">Name</Label>
        <Input id="name" className="mt-2" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input id="phone" className="mt-2" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </div>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" className="mt-2" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <fieldset className="space-y-2 text-sm">
        <legend className="font-medium">Notification preferences</legend>
        <label className="flex items-center gap-2"><input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} /> Email</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={smsAlerts} onChange={(e) => setSmsAlerts(e.target.checked)} /> SMS</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={pushAlerts} onChange={(e) => setPushAlerts(e.target.checked)} /> Push</label>
      </fieldset>
      <Button onClick={save}>Save profile</Button>
    </div>
  );
}
