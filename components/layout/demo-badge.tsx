import { isDemoMode } from "@/config/env";

export function DemoBadge() {
  if (!isDemoMode()) return null;
  return (
    <div className="pointer-events-none fixed bottom-4 left-4 z-50">
      <span className="pointer-events-auto rounded-full border border-white/10 bg-navy-900/90 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent shadow-lg backdrop-blur">
        Demo mode
      </span>
    </div>
  );
}
