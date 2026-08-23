import { HostForm } from "@/components/host/host-form";
import { SiteShell } from "@/components/layout/site-shell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Host a locker", "Add a LOCKFLOW locker to your site and increase footfall.", "/host");

export default function HostPage() {
  return (
    <SiteShell>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-2 lg:px-8">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">Host a LOCKFLOW locker</h1>
          <p className="mt-4 text-muted">Bring 24/7 collection to your lobby, concourse or retail floor.</p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Increased footfall", "Additional revenue", "Customer convenience", "24/7 access", "Sustainable delivery infrastructure"].map((item) => (
              <li key={item} className="rounded-2xl bg-white px-4 py-3">{item}</li>
            ))}
          </ul>
        </div>
        <HostForm />
      </section>
    </SiteShell>
  );
}
