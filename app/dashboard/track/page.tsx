import Link from "next/link";
import { getSessionUser } from "@/lib/auth/session";
import { parcelService } from "@/lib/services/parcel-service";

export default async function DashboardTrackPage() {
  const user = await getSessionUser();
  const parcels = parcelService.list(user?.id);
  return (
    <div>
      <h1 className="text-3xl font-semibold">Track</h1>
      <ul className="mt-6 space-y-3">
        {parcels.map((p) => (
          <li key={p.id}>
            <Link className="font-medium" href={`/tracking/${p.trackingNumber}`}>{p.trackingNumber}</Link>
            <span className="ml-3 text-sm text-muted">{p.status.replaceAll("_", " ")}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
