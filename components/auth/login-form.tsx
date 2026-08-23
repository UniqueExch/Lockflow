"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export function LoginForm({ next }: { next?: string }) {
  const router = useRouter();
  const [email, setEmail] = useState<string>(siteConfig.demo.customer.email);
  const [password, setPassword] = useState<string>(siteConfig.demo.customer.password);
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    const result = await signIn("credentials", { email, password, redirect: false });
    setPending(false);
    if (result?.error) return toast.error("Check email and password");
    const destination = next || (email.includes("ops@") ? "/admin" : email.includes("routes@") ? "/courier" : "/dashboard");
    router.push(destination);
    router.refresh();
  }

  return (
    <form className="mt-8 space-y-4" onSubmit={submit}>
      <div>
        <Label htmlFor="email">Email</Label>
        <Input id="email" className="mt-2" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input id="password" className="mt-2" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
      </div>
      <Button type="submit" className="w-full" disabled={pending}>{pending ? "Signing in…" : "Continue"}</Button>
      <div className="grid gap-2 text-xs text-muted">
        <p>Customer · {siteConfig.demo.customer.email}</p>
        <p>Admin · {siteConfig.demo.admin.email}</p>
        <p>Courier · {siteConfig.demo.courier.email}</p>
        <p>Password · {siteConfig.demo.customer.password}</p>
      </div>
    </form>
  );
}
