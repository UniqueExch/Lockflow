import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-navy-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">{siteConfig.tagline}</p>
        </div>
        {(
          [
            ["Product", siteConfig.footer.product],
            ["Company", siteConfig.footer.company],
            ["Support", siteConfig.footer.support],
          ] as const
        ).map(([title, links]) => (
          <div key={title}>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/40">{title}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/70">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/40 sm:flex-row sm:justify-between lg:px-8">
          <p>© {new Date().getFullYear()} LOCKFLOW. All rights reserved.</p>
          <p>Encrypted access · Short-lived tokens · Hardware commands stay server-side.</p>
        </div>
      </div>
    </footer>
  );
}
