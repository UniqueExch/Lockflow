"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  Boxes,
  Home,
  LifeBuoy,
  MapPinned,
  Package,
  Receipt,
  ScanLine,
  UserRound,
} from "lucide-react";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Logo } from "@/components/brand/logo";
import { DemoBadge } from "@/components/layout/demo-badge";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/send", label: "Send parcel", icon: Package },
  { href: "/dashboard/receive", label: "Receive parcel", icon: ScanLine },
  { href: "/dashboard/track", label: "Track", icon: Boxes },
  { href: "/dashboard/lockers", label: "My lockers", icon: MapPinned },
  { href: "/dashboard/transactions", label: "Transactions", icon: Receipt },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/dashboard/profile", label: "Profile", icon: UserRound },
  { href: "/dashboard/support", label: "Support", icon: LifeBuoy },
];

export function CustomerShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-full bg-paper">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-white/10 bg-navy-950 p-5 text-white lg:block">
        <Logo light />
        <div className="mt-6">
          <SignOutButton light />
        </div>
        <nav className="mt-8 space-y-1" aria-label="Customer">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm",
                pathname === item.href ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <div className="px-4 py-6 pb-24 lg:px-8">{children}</div>
      </div>
      <nav className="fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-line bg-white/95 px-2 py-2 backdrop-blur lg:hidden" aria-label="Mobile">
        {items.slice(0, 5).map((item) => (
          <Link key={item.href} href={item.href} className={cn("grid min-w-[64px] place-items-center gap-1 py-1 text-[11px]", pathname === item.href ? "text-navy-950" : "text-muted")}>
            <item.icon className="h-5 w-5" />
            {item.label.split(" ")[0]}
          </Link>
        ))}
      </nav>
      <DemoBadge />
    </div>
  );
}
