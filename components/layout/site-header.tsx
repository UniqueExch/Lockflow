"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export function SiteHeader({ inverted = false }: { inverted?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={inverted ? "absolute inset-x-0 top-0 z-30" : "sticky top-0 z-30 border-b border-line bg-white/90 backdrop-blur"}>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" aria-label="LOCKFLOW home">
          <Logo light={inverted} />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={inverted ? "text-white/75 transition hover:text-white" : "text-muted transition hover:text-ink"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant={inverted ? "ghost" : "outline"} className={inverted ? "text-white hover:bg-white/10" : ""}>
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild variant={inverted ? "default" : "dark"}>
            <Link href="/send">Send a parcel</Link>
          </Button>
        </div>
        <button
          type="button"
          className={inverted ? "rounded-full p-2 text-white md:hidden" : "rounded-full p-2 text-ink md:hidden"}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-navy-950 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href} className="py-2 text-white" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Button asChild>
              <Link href="/lockers">Find a locker</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
