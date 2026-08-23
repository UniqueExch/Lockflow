import { cn } from "@/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("rounded-[1.4rem] border border-line bg-white shadow-[0_12px_40px_rgba(16,24,40,0.04)]", className)} {...props} />;
}

export function Badge({
  className,
  tone = "neutral",
  ...props
}: React.ComponentProps<"span"> & { tone?: "neutral" | "good" | "warn" | "bad" | "info" }) {
  const tones = {
    neutral: "bg-paper text-muted",
    good: "bg-accent/15 text-accent-deep",
    warn: "bg-warn/15 text-amber-700",
    bad: "bg-danger/12 text-danger",
    info: "bg-signal/12 text-signal",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide", tones[tone], className)} {...props} />;
}
