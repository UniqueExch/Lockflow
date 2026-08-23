import { cn } from "@/lib/utils";

export function Logo({ className, light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className={cn(
          "relative grid h-9 w-9 place-items-center rounded-2xl",
          light ? "bg-accent text-navy-950" : "bg-navy-900 text-accent",
        )}
      >
        <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none">
          <path d="M8 14.5V12a8 8 0 0 1 16 0v2.5" stroke="currentColor" strokeWidth="2.2" />
          <rect x="6" y="14.5" width="20" height="13" rx="3.5" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 19v4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
      <span className={cn("text-[17px] font-semibold tracking-[-0.04em]", light ? "text-white" : "text-navy-950")}>
        LOCKFLOW
      </span>
    </span>
  );
}
