"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { bookingSchema } from "@/lib/validations/booking";
import { formatPence } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import type { LockerSummary } from "@/types";
import { z } from "zod";

type FormValues = z.infer<typeof bookingSchema>;

const steps = [
  "Origin",
  "Destination",
  "Size",
  "Sender",
  "Recipient",
  "Speed",
  "Price",
  "Payment",
  "Confirm",
];

const sizeCopy = {
  XS: "Documents and small accessories",
  S: "Shoebox or small retail bag",
  M: "Standard clothing parcel",
  L: "Multi-item box",
  XL: "Bulky or stacked items",
};

export function SendFlow({ lockers, originId }: { lockers: LockerSummary[]; originId?: string }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [pending, setPending] = useState(false);
  const form = useForm<FormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      originLockerId: originId ?? lockers[0]?.id ?? "",
      destinationType: "LOCKER",
      destinationLockerId: lockers[1]?.id ?? "",
      size: "M",
      speed: "STANDARD",
      senderName: "Maya Chen",
      senderEmail: "maya@lockflow.demo",
      senderPhone: "+44 7700 900221",
      recipientName: "",
      recipientEmail: "",
      recipientPhone: "",
      cardNumber: "4242424242424242",
      cardName: "Maya Chen",
      cardExpiry: "12/28",
      cardCvc: "123",
    },
  });

  const watched = useWatch({ control: form.control });
  const values = (watched ?? form.getValues()) as FormValues;
  const price = useMemo(() => {
    const base = { XS: 290, S: 390, M: 490, L: 690, XL: 890 }[values.size] ?? 490;
    const speed = { STANDARD: 1, EXPRESS: 1.4, SAME_DAY: 1.8 }[values.speed] ?? 1;
    const dest = values.destinationType === "LOCKER" ? 0 : 180;
    return Math.round(base * speed + dest);
  }, [values.destinationType, values.size, values.speed]);

  async function next() {
    const fields: Array<(keyof FormValues)[]> = [
      ["originLockerId"],
      ["destinationType", "destinationLockerId", "destinationAddress"],
      ["size"],
      ["senderName", "senderEmail", "senderPhone"],
      ["recipientName", "recipientEmail", "recipientPhone"],
      ["speed"],
      [],
      ["cardNumber", "cardName", "cardExpiry", "cardCvc"],
    ];
    const ok = await form.trigger(fields[step] ?? []);
    if (ok) setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  async function submit(data: FormValues) {
    setPending(true);
    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    setPending(false);
    if (!res.ok || !json.ok) {
      toast.error(json.error ?? "Sign in to complete booking");
      if (res.status === 401) router.push("/login?next=/send");
      return;
    }
    toast.success("Booking confirmed");
    router.push(`/send/confirmation?id=${json.data.parcel.id}`);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
      <ol className="hidden lg:block">
        {steps.map((label, index) => (
          <li key={label} className={`border-l-2 py-2 pl-4 text-sm ${index === step ? "border-accent text-navy-950" : "border-line text-muted"}`}>
            {label}
          </li>
        ))}
      </ol>
      <Card className="p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">
          Step {step + 1} / {steps.length}
        </p>
        <h2 className="mt-2 text-2xl font-semibold">{steps[step]}</h2>
        <form className="mt-6 space-y-5" onSubmit={form.handleSubmit(submit)}>
          {step === 0 ? (
            <Fieldset>
              {lockers.map((locker) => (
                <Choice key={locker.id} checked={values.originLockerId === locker.id} onChange={() => form.setValue("originLockerId", locker.id)} title={locker.name} copy={`${locker.location} · ${locker.availability.M} M open`} />
              ))}
            </Fieldset>
          ) : null}
          {step === 1 ? (
            <Fieldset>
              {(["LOCKER", "HOME", "BUSINESS"] as const).map((type) => (
                <Choice key={type} checked={values.destinationType === type} onChange={() => form.setValue("destinationType", type)} title={type === "LOCKER" ? "Another locker" : type === "HOME" ? "Home address" : "Business address"} copy={type} />
              ))}
              {values.destinationType === "LOCKER" ? (
                lockers.filter((l) => l.id !== values.originLockerId).map((locker) => (
                  <Choice key={locker.id} checked={values.destinationLockerId === locker.id} onChange={() => form.setValue("destinationLockerId", locker.id)} title={locker.name} copy={locker.postcode} />
                ))
              ) : (
                <div>
                  <Label htmlFor="destinationAddress">Address</Label>
                  <Input id="destinationAddress" className="mt-2" {...form.register("destinationAddress")} />
                  <Error message={form.formState.errors.destinationAddress?.message} />
                </div>
              )}
            </Fieldset>
          ) : null}
          {step === 2 ? (
            <div className="grid gap-3 sm:grid-cols-5">
              {(["XS", "S", "M", "L", "XL"] as const).map((size) => (
                <button key={size} type="button" onClick={() => form.setValue("size", size)} className={`rounded-2xl border p-4 text-left ${values.size === size ? "border-navy-900 bg-navy-950 text-white" : "border-line"}`}>
                  <p className="text-lg font-semibold">{size}</p>
                  <p className="mt-1 text-xs opacity-70">{sizeCopy[size]}</p>
                </button>
              ))}
            </div>
          ) : null}
          {step === 3 ? (
            <PersonFields prefix="sender" form={form} />
          ) : null}
          {step === 4 ? (
            <PersonFields prefix="recipient" form={form} />
          ) : null}
          {step === 5 ? (
            <Fieldset>
              {([
                ["STANDARD", "Standard · 48 hours"],
                ["EXPRESS", "Express · 24 hours"],
                ["SAME_DAY", "Same day · 8 hours"],
              ] as const).map(([speed, label]) => (
                <Choice key={speed} checked={values.speed === speed} onChange={() => form.setValue("speed", speed)} title={label} copy="Price updates on the next step" />
              ))}
            </Fieldset>
          ) : null}
          {step === 6 ? (
            <div className="rounded-2xl bg-paper p-6">
              <p className="text-sm text-muted">Estimated total</p>
              <p className="mt-2 text-4xl font-semibold">{formatPence(price)}</p>
              <p className="mt-3 text-sm text-muted">{values.size} · {values.speed.replace("_", " ")} · {values.destinationType.toLowerCase()}</p>
            </div>
          ) : null}
          {step === 7 ? (
            <div className="grid gap-4">
              <div>
                <Label htmlFor="cardName">Name on card</Label>
                <Input id="cardName" className="mt-2" {...form.register("cardName")} />
              </div>
              <div>
                <Label htmlFor="cardNumber">Card number</Label>
                <Input id="cardNumber" className="mt-2" inputMode="numeric" {...form.register("cardNumber")} />
                <Error message={form.formState.errors.cardNumber?.message} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="cardExpiry">Expiry</Label>
                  <Input id="cardExpiry" className="mt-2" placeholder="MM/YY" {...form.register("cardExpiry")} />
                </div>
                <div>
                  <Label htmlFor="cardCvc">CVC</Label>
                  <Input id="cardCvc" className="mt-2" {...form.register("cardCvc")} />
                </div>
              </div>
              <p className="text-xs text-muted">Stripe-ready payment adapter. Demo charges are simulated and never leave this app.</p>
            </div>
          ) : null}
          {step === 8 ? (
            <div className="space-y-3 text-sm">
              <p>Review and generate booking ID, QR codes and collection PIN.</p>
              <p className="rounded-2xl bg-paper p-4">Total due {formatPence(price)}</p>
            </div>
          ) : null}
          <div className="flex justify-between pt-2">
            <Button type="button" variant="outline" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
              Back
            </Button>
            {step < steps.length - 1 ? (
              <Button type="button" onClick={next}>Continue</Button>
            ) : (
              <Button type="submit" disabled={pending}>{pending ? "Confirming…" : "Pay and book"}</Button>
            )}
          </div>
        </form>
      </Card>
    </div>
  );
}

function Fieldset({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-3">{children}</div>;
}

function Choice({ title, copy, checked, onChange }: { title: string; copy: string; checked: boolean; onChange: () => void }) {
  return (
    <label className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 ${checked ? "border-navy-900 bg-paper" : "border-line"}`}>
      <input type="radio" checked={checked} onChange={onChange} className="mt-1" />
      <span>
        <span className="block font-medium">{title}</span>
        <span className="block text-sm text-muted">{copy}</span>
      </span>
    </label>
  );
}

function PersonFields({ prefix, form }: { prefix: "sender" | "recipient"; form: ReturnType<typeof useForm<FormValues>> }) {
  return (
    <div className="grid gap-4">
      <div>
        <Label htmlFor={`${prefix}Name`}>Name</Label>
        <Input id={`${prefix}Name`} className="mt-2" {...form.register(`${prefix}Name`)} />
        <Error message={form.formState.errors[`${prefix}Name`]?.message} />
      </div>
      <div>
        <Label htmlFor={`${prefix}Email`}>Email</Label>
        <Input id={`${prefix}Email`} className="mt-2" type="email" {...form.register(`${prefix}Email`)} />
        <Error message={form.formState.errors[`${prefix}Email`]?.message} />
      </div>
      <div>
        <Label htmlFor={`${prefix}Phone`}>Phone</Label>
        <Input id={`${prefix}Phone`} className="mt-2" {...form.register(`${prefix}Phone`)} />
        <Error message={form.formState.errors[`${prefix}Phone`]?.message} />
      </div>
    </div>
  );
}

function Error({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs text-danger">{message}</p>;
}
