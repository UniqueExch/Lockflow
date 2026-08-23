import { notFound } from "next/navigation";
import { TrackingClient } from "@/components/tracking/tracking-client";
import { SiteShell } from "@/components/layout/site-shell";
import { getParcelView } from "@/lib/api/parcel-view";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMeta("Parcel tracking", "Follow a LOCKFLOW parcel from booking to collection.", "/tracking");

export default async function TrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getParcelView(id);
  if (!detail) notFound();
  return (
    <SiteShell>
      <section className="mx-auto max-w-5xl px-5 py-12 lg:px-8">
        <TrackingClient initial={detail} />
      </section>
    </SiteShell>
  );
}
