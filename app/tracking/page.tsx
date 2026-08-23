"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DemoBadge } from "@/components/layout/demo-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function TrackingSearchPage() {
  const [id, setId] = useState("LF9K2M4Q");
  const router = useRouter();
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader />
      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center px-5 py-16">
        <h1 className="text-4xl font-semibold tracking-tight">Track a parcel</h1>
        <p className="mt-3 text-muted">Enter a LOCKFLOW tracking number to see the live timeline.</p>
        <form
          className="mt-6 flex gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(`/tracking/${id.trim()}`);
          }}
        >
          <Input value={id} onChange={(e) => setId(e.target.value)} aria-label="Tracking number" />
          <Button type="submit">Track</Button>
        </form>
      </main>
      <SiteFooter />
      <DemoBadge />
    </div>
  );
}
