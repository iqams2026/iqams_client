"use client";

import {
  BarChart3,
  ClipboardList,
  FileText,
  GraduationCap,
  Search,
  UploadCloud,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { SignOutButton } from "./sign-out-button";

type FacultyShellProps = {
  children: ReactNode;
  title: string;
  userName: string;
};

const navigationItems: Array<{
  href: string;
  icon: LucideIcon;
  label: string;
}> = [
  { href: "/faculty-dashboard", icon: BarChart3, label: "Dashboard" },
  { href: "/my-courses", icon: GraduationCap, label: "My Courses" },
  { href: "/course-file", icon: FileText, label: "Course File" },
  { href: "/my-evidence", icon: UploadCloud, label: "Evidence" },
  { href: "/assessment-records", icon: ClipboardList, label: "Assessments" },
  { href: "/faculty-reports", icon: FileText, label: "Reports" },
];

export function FacultyShell({ children, title, userName }: FacultyShellProps) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen bg-[#eef3f7] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#d8e0ea] bg-white lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-[#e4eaf0] px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#4f46e5] text-xl font-bold text-white">
            F
          </div>
          <div>
            <p className="text-lg font-bold">IQAMS</p>
            <p className="text-sm text-[#667085]">Faculty Console</p>
          </div>
        </div>

        <nav className="space-y-1 px-4 py-6">
          {navigationItems.map(({ href, icon: Icon, label }) => {
            const isActive = pathname === href;

            return (
              <Link
                className={[
                  "flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold transition",
                  isActive
                    ? "bg-[#4f46e5] text-white"
                    : "text-[#465366] hover:bg-[#eef3f7]",
                ].join(" ")}
                href={href}
                key={href}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-[#d8e0ea] bg-white/95 backdrop-blur">
          <div className="flex h-20 items-center justify-between gap-4 px-5 sm:px-8">
            <div>
              <h1 className="text-2xl font-bold tracking-normal">{title}</h1>
              <p className="text-sm text-[#667085]">
                Welcome back, {userName}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden h-11 w-80 items-center gap-2 rounded-md border border-[#d8e0ea] bg-[#f8fafc] px-3 md:flex">
                <Search className="h-4 w-4 text-[#667085]" />
                <span className="text-sm text-[#667085]">
                  Search course records
                </span>
              </div>
              <SignOutButton />
            </div>
          </div>
        </header>

        {children}
      </section>
    </main>
  );
}
