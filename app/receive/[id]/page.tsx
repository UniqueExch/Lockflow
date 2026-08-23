import { notFound } from "next/navigation";
import { CollectionExperience } from "@/components/receive/collection-experience";
import { SiteShell } from "@/components/layout/site-shell";
import { getParcelView } from "@/lib/api/parcel-view";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMeta("Collection", "Your parcel is ready at a LOCKFLOW locker.", "/receive");

export default async function ReceiveDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const detail = await getParcelView(id);
  if (!detail) notFound();
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <CollectionExperience
          parcel={detail.parcel}
          destination={detail.destination}
          accessCodes={detail.accessCodes}
          qrCodes={detail.qrCodes}
        />
      </section>
    </SiteShell>
  );
}
