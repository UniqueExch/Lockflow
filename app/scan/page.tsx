import { SiteShell } from "@/components/layout/site-shell";
import { QrScanner } from "@/components/qr/qr-scanner";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("QR scanner", "Verify a LOCKFLOW access token without exposing credentials.", "/scan");

export default function ScanPage() {
  return (
    <SiteShell>
      <section className="mx-auto max-w-lg px-5 py-12">
        <h1 className="text-3xl font-semibold">QR scanner</h1>
        <p className="mt-2 text-muted">Tokens are signed and short-lived. PINs never travel inside the QR payload.</p>
        <div className="mt-6">
          <QrScanner />
        </div>
      </section>
    </SiteShell>
  );
}
