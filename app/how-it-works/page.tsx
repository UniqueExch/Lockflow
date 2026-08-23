import { HowItWorks } from "@/components/landing/how-it-works";
import { SiteShell } from "@/components/layout/site-shell";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("How it works", "Book, drop, notify and collect through LOCKFLOW smart lockers.", "/how-it-works");

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <div className="bg-paper pt-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h1 className="text-5xl font-semibold tracking-tight">How LOCKFLOW works</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">A locker-native delivery loop designed for people who are not at the door.</p>
        </div>
        <HowItWorks />
      </div>
    </SiteShell>
  );
}
