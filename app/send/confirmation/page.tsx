import { notFound } from "next/navigation";
import { SiteShell } from "@/components/layout/site-shell";
import { ConfirmationView } from "@/components/send/confirmation-view";
import { getParcelView } from "@/lib/api/parcel-view";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = pageMeta("Booking confirmed", "Your LOCKFLOW booking, drop-off QR and collection PIN.", "/send/confirmation");

export default async function ConfirmationPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { id } = await searchParams;
  if (!id) notFound();
  const detail = await getParcelView(id);
  if (!detail) notFound();
  return (
    <SiteShell>
      <section className="mx-auto max-w-4xl px-5 py-12 lg:px-8">
        <ConfirmationView
          parcel={detail.parcel}
          origin={detail.origin}
          accessCodes={detail.accessCodes}
          qrCodes={detail.qrCodes}
        />
      </section>
    </SiteShell>
  );
}
