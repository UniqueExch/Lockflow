import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="grid min-h-full place-items-center px-6 py-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">404</p>
        <h1 className="mt-3 text-4xl font-semibold">This locker bay is empty.</h1>
        <Button asChild className="mt-6">
          <Link href="/">Back to LOCKFLOW</Link>
        </Button>
      </div>
    </div>
  );
}
