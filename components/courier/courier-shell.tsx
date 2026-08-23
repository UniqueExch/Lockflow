import { DemoBadge } from "@/components/layout/demo-badge";
import { Logo } from "@/components/brand/logo";

export function CourierShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full bg-navy-950 text-white">
      <header className="flex items-center justify-between px-4 py-4">
        <Logo light />
        <span className="text-[11px] uppercase tracking-[0.18em] text-white/40">Courier</span>
      </header>
      <main className="px-4 pb-10">{children}</main>
      <DemoBadge />
    </div>
  );
}
