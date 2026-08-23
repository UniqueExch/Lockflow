"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";

export default function SupportPage() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  return (
    <div className="max-w-lg">
      <h1 className="text-3xl font-semibold">Support</h1>
      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (subject.length < 4 || message.length < 12) return toast.error("Add a little more detail");
          toast.success("Ticket captured in demo mode");
          setSubject("");
          setMessage("");
        }}
      >
        <div>
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" className="mt-2" value={subject} onChange={(e) => setSubject(e.target.value)} />
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" className="mt-2" value={message} onChange={(e) => setMessage(e.target.value)} />
        </div>
        <Button type="submit">Send</Button>
      </form>
    </div>
  );
}
