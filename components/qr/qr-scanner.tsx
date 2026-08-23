"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function QrScanner() {
  const [token, setToken] = useState("");
  const [result, setResult] = useState<string>("");
  const reduce = useReducedMotion();

  async function verify() {
    const res = await fetch("/api/qr/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
    const json = await res.json();
    if (!json.ok) return toast.error(json.error);
    setResult(`${json.data.purpose} · ${json.data.trackingNumber}`);
    toast.success("Token verified. Hardware command would now go through the locker service.");
  }

  return (
    <div className="rounded-[1.6rem] bg-white p-5 text-navy-950">
      <div className="relative mx-auto aspect-square max-w-xs overflow-hidden rounded-[1.4rem] bg-navy-950">
        <motion.div
          className="absolute inset-x-6 h-0.5 bg-accent"
          animate={reduce ? undefined : { y: [24, 220, 24] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        />
        <p className="absolute inset-x-0 bottom-4 text-center text-xs uppercase tracking-[0.2em] text-white/40">Camera ready</p>
      </div>
      <Input className="mt-4" value={token} onChange={(e) => setToken(e.target.value)} placeholder="Paste access token" aria-label="QR token" />
      <Button className="mt-3 w-full" onClick={verify}>Verify token</Button>
      {result ? <p className="mt-3 text-sm">{result}</p> : null}
    </div>
  );
}
