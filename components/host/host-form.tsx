"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { hostSchema } from "@/lib/validations/booking";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import type { z } from "zod";

type Values = z.infer<typeof hostSchema>;

export function HostForm() {
  const form = useForm<Values>({
    resolver: zodResolver(hostSchema),
    defaultValues: {
      businessName: "",
      businessType: "Retail",
      address: "",
      postcode: "",
      space: "",
      placement: "INDOOR",
      hours: "Open 24 hours",
      contactName: "",
      contactEmail: "",
      contactPhone: "",
    },
  });

  async function onSubmit(values: Values) {
    const res = await fetch("/api/host", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error);
    toast.success("Application received. Our partnerships team will follow up.");
    form.reset();
  }

  return (
    <Card className="p-6">
      <form className="grid gap-4" onSubmit={form.handleSubmit(onSubmit)}>
        {[
          ["businessName", "Business name"],
          ["businessType", "Business type"],
          ["address", "Address"],
          ["postcode", "Postcode"],
          ["space", "Available space"],
          ["hours", "Opening hours"],
          ["contactName", "Contact name"],
          ["contactEmail", "Contact email"],
          ["contactPhone", "Contact phone"],
        ].map(([name, label]) => (
          <div key={name}>
            <Label htmlFor={name}>{label}</Label>
            {name === "space" ? (
              <Textarea id={name} className="mt-2" {...form.register(name as keyof Values)} />
            ) : (
              <Input id={name} className="mt-2" {...form.register(name as keyof Values)} />
            )}
          </div>
        ))}
        <div>
          <Label htmlFor="placement">Indoor or outdoor</Label>
          <select id="placement" className="mt-2 h-11 w-full rounded-2xl border border-line px-3" {...form.register("placement")}>
            <option value="INDOOR">Indoor</option>
            <option value="OUTDOOR">Outdoor</option>
          </select>
        </div>
        <Button type="submit">Submit application</Button>
      </form>
    </Card>
  );
}
