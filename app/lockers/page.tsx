import { LockerFinder } from "@/components/maps/locker-finder";
import { SiteShell } from "@/components/layout/site-shell";
import { lockerService } from "@/lib/services/locker-service";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Find a locker",
  "Search the LOCKFLOW smart locker network by postcode, size and live availability.",
  "/lockers",
);

export default function LockersPage() {
  const lockers = lockerService.list({ lat: 51.515, lng: -0.12 });
  return (
    <SiteShell>
      <section className="bg-paper py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Live locker map</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950">Find a locker</h1>
          <p className="mt-3 max-w-2xl text-muted">Availability updates from the locker service. Map tiles are ready to swap for Mapbox when a token is present.</p>
          <div className="mt-8">
            <LockerFinder initial={lockers} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
