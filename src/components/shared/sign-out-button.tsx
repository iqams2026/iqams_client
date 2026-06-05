"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export function SignOutButton() {
  return (
    <button
      aria-label="Log out"
      className="inline-flex h-11 items-center gap-2 rounded-md border border-[#d8e0ea] bg-white px-3 text-sm font-semibold text-[#344054] transition hover:bg-[#f8fafc]"
      onClick={() => signOut({ callbackUrl: "/login" })}
      type="button"
    >
      <LogOut className="h-4 w-4" />
      <span className="hidden sm:inline">Log out</span>
    </button>
  );
}
