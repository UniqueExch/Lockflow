import { QrScanner } from "@/components/qr/qr-scanner";

export default function CourierScanPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold">Scan</h1>
      <p className="mt-2 text-white/60">Camera integration is stubbed. Paste a token or scan when hardware is connected.</p>
      <div className="mt-6">
        <QrScanner />
      </div>
    </div>
  );
}
