import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardSendPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Send parcel</h1>
      <p className="mt-2 text-muted">The booking flow writes into the same locker and payment services used on the public site.</p>
      <Button asChild className="mt-6"><Link href="/send">Start booking</Link></Button>
    </div>
  );
}
