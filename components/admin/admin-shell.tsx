"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  BarChart3,
  Boxes,
  CreditCard,
  FileText,
  Settings,
  Shield,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Logo } from "@/components/brand/logo";
import { DemoBadge } from "@/components/layout/demo-badge";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: Activity },
  { href: "/admin/lockers", label: "Live lockers", icon: Boxes },
  { href: "/admin/deliveries", label: "Deliveries", icon: Truck },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/couriers", label: "Couriers", icon: Shield },
  { href: "/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/admin/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/reports", label: "Reports", icon: FileText },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-full bg-[#f3f5f8]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-navy-950 p-5 text-white lg:block">
        <Logo light />
        <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-white/35">Operations</p>
        <div className="mt-4">
          <SignOutButton light />
        </div>
        <nav className="mt-6 space-y-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm",
                pathname === item.href ? "bg-accent text-navy-950" : "text-white/65 hover:bg-white/5 hover:text-white",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-64">
        <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-3 lg:hidden">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="px-4 py-6 lg:px-8">{children}</div>
      </div>
      <DemoBadge />
    </div>
  );
}
