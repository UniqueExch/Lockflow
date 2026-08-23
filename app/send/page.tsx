import { SiteShell } from "@/components/layout/site-shell";
import { SendFlow } from "@/components/send/send-flow";
import { lockerService } from "@/lib/services/locker-service";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Send a parcel", "Book a locker-to-locker or locker-to-address delivery on LOCKFLOW.", "/send");

export default async function SendPage({ searchParams }: { searchParams: Promise<{ origin?: string }> }) {
  const { origin } = await searchParams;
  const lockers = lockerService.list({ lat: 51.515, lng: -0.12 });
  return (
    <SiteShell>
      <section className="mx-auto max-w-6xl px-5 py-12 lg:px-8">
        <h1 className="text-4xl font-semibold tracking-tight">Send a parcel</h1>
        <p className="mt-3 max-w-2xl text-muted">Nine-step booking with live locker availability, dynamic pricing and simulated card capture.</p>
        <div className="mt-8">
          <SendFlow lockers={lockers} originId={origin} />
        </div>
      </section>
    </SiteShell>
  );
}
