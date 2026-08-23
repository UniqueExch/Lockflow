import { DemoBadge } from "@/components/layout/demo-badge";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export function SiteShell({
  children,
  invertedHeader = false,
}: {
  children: React.ReactNode;
  invertedHeader?: boolean;
}) {
  return (
    <div className="flex min-h-full flex-col">
      <SiteHeader inverted={invertedHeader} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <DemoBadge />
    </div>
  );
}
