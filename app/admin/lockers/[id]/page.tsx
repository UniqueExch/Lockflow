import { notFound } from "next/navigation";
import { DigitalTwin } from "@/components/locker/digital-twin";
import { lockerService } from "@/lib/services/locker-service";
import { getStore } from "@/lib/store/demo-store";

export default async function AdminLockerPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const locker = lockerService.get(id);
  if (!locker) notFound();
  const events = getStore().lockerEvents.filter((e) => e.lockerId === locker.id).slice(0, 8);
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{locker.id}</p>
      <h1 className="mt-2 text-3xl font-semibold">{locker.name}</h1>
      <DigitalTwin locker={locker} events={events} />
    </div>
  );
}
