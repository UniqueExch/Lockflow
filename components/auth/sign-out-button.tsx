"use client";

import { signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function SignOutButton({ light = false }: { light?: boolean }) {
  return (
    <Button
      size="sm"
      variant={light ? "ghost" : "outline"}
      className={light ? "text-white/70 hover:bg-white/10 hover:text-white" : ""}
      onClick={() => signOut({ callbackUrl: "/" })}
    >
      Sign out
    </Button>
  );
}
