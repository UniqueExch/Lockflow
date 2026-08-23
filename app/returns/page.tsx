import { ReturnsFlow } from "@/components/returns/returns-flow";
import { SiteShell } from "@/components/layout/site-shell";
import { lockerService } from "@/lib/services/locker-service";
import { parcelService } from "@/lib/services/parcel-service";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Parcel returns", "Return a parcel through the LOCKFLOW locker network.", "/returns");

export default function ReturnsPage() {
  const parcels = parcelService.list("usr-maya");
  const lockers = lockerService.list();
  return (
    <SiteShell>
      <section className="mx-auto max-w-3xl px-5 py-12 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Return a parcel</h1>
        <p className="mt-3 text-muted">Select an order, choose a locker, generate a return QR, then drop.</p>
        <div className="mt-8">
          <ReturnsFlow parcels={parcels} lockers={lockers} />
        </div>
      </section>
    </SiteShell>
  );
}
