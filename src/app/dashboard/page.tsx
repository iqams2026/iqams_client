import {
  Activity,
  AlertTriangle,
  BarChart3,
  Bell,
  Building2,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LayoutDashboard,
  Search,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";

const metrics = [
  {
    label: "Active Programs",
    value: "42",
    detail: "8 departments",
    icon: GraduationCap,
  },
  {
    label: "SAR Progress",
    value: "76%",
    detail: "12 reports in review",
    icon: FileText,
  },
  {
    label: "Faculty Records",
    value: "318",
    detail: "24 pending updates",
    icon: Users,
  },
  {
    label: "Compliance Score",
    value: "91%",
    detail: "NBA criteria aligned",
    icon: ShieldCheck,
  },
];

const reviews = [
  {
    title: "Criterion 2 evidence review",
    owner: "IQAC Cell",
    status: "Due today",
    tone: "text-red-700 bg-red-50 border-red-200",
  },
  {
    title: "Mechanical program SAR",
    owner: "HOD Mechanical",
    status: "In progress",
    tone: "text-amber-700 bg-amber-50 border-amber-200",
  },
  {
    title: "Faculty publication audit",
    owner: "Admin Office",
    status: "Ready",
    tone: "text-emerald-700 bg-emerald-50 border-emerald-200",
  },
];

const departments = [
  ["Computer Science", "94%", "Complete"],
  ["Electronics", "82%", "Review"],
  ["Mechanical", "71%", "Pending"],
  ["Civil", "88%", "Complete"],
];

const navigationItems: Array<{
  icon: LucideIcon;
  label: string;
  active: boolean;
}> = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Building2, label: "Institutions", active: false },
  { icon: GraduationCap, label: "Programs", active: false },
  { icon: ClipboardCheck, label: "Accreditation", active: false },
  { icon: Users, label: "Users", active: false },
  { icon: BarChart3, label: "Reports", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#eef3f7] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#d8e0ea] bg-white lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-[#e4eaf0] px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#1d4ed8] text-xl font-bold text-white">
            I
          </div>
          <div>
            <p className="text-lg font-bold">IQAMS</p>
            <p className="text-sm text-[#667085]">Admin Console</p>
          </div>
        </div>

        <nav className="space-y-1 px-4 py-6">
          {navigationItems.map(({ icon: Icon, label, active }) => (
            <button
              className={[
                "flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm font-semibold transition",
                active
                  ? "bg-[#1d4ed8] text-white"
                  : "text-[#465366] hover:bg-[#eef3f7]",
              ].join(" ")}
              key={label}
              type="button"
            >
              <Icon className="h-5 w-5" />
              {label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-[#d8e0ea] bg-white/95 backdrop-blur">
          <div className="flex h-20 items-center justify-between gap-4 px-5 sm:px-8">
            <div>
              <h1 className="text-2xl font-bold tracking-normal">
                Admin Dashboard
              </h1>
              <p className="text-sm text-[#667085]">
                Welcome back, {session.user?.name ?? "Administrator"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden h-11 w-80 items-center gap-2 rounded-md border border-[#d8e0ea] bg-[#f8fafc] px-3 md:flex">
                <Search className="h-4 w-4 text-[#667085]" />
                <span className="text-sm text-[#667085]">Search records</span>
              </div>
              <button
                aria-label="Notifications"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-[#d8e0ea] bg-white text-[#344054]"
                type="button"
              >
                <Bell className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        <div className="px-5 py-6 sm:px-8">
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <article
                  className="rounded-lg border border-[#d8e0ea] bg-white p-5"
                  key={metric.label}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-[#667085]">
                      {metric.label}
                    </p>
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e0f2fe] text-[#0369a1]">
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="mt-5 text-3xl font-bold tracking-normal">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm text-[#667085]">{metric.detail}</p>
                </article>
              );
            })}
          </section>

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
            <div className="rounded-lg border border-[#d8e0ea] bg-white">
              <div className="flex items-center justify-between border-b border-[#e4eaf0] px-5 py-4">
                <div>
                  <h2 className="text-lg font-bold">Accreditation Readiness</h2>
                  <p className="text-sm text-[#667085]">
                    Department-wise evidence completion
                  </p>
                </div>
                <Activity className="h-5 w-5 text-[#1d4ed8]" />
              </div>

              <div className="p-5">
                <div className="h-72 rounded-md border border-[#e4eaf0] bg-[#f8fafc] p-5">
                  <div className="flex h-full items-end gap-4">
                    {[68, 84, 57, 92, 76, 88, 63].map((height, index) => (
                      <div className="flex flex-1 flex-col items-center gap-3" key={height}>
                        <div
                          className="w-full rounded-t-md bg-[#1d4ed8]"
                          style={{ height: `${height}%` }}
                        />
                        <span className="text-xs font-semibold text-[#667085]">
                          C{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {departments.map(([name, progress, status]) => (
                    <div
                      className="rounded-md border border-[#e4eaf0] bg-white p-4"
                      key={name}
                    >
                      <div className="flex items-center justify-between">
                        <p className="font-semibold">{name}</p>
                        <p className="text-sm font-bold text-[#1d4ed8]">
                          {progress}
                        </p>
                      </div>
                      <p className="mt-2 text-sm text-[#667085]">{status}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <section className="rounded-lg border border-[#d8e0ea] bg-white">
                <div className="border-b border-[#e4eaf0] px-5 py-4">
                  <h2 className="text-lg font-bold">Pending Reviews</h2>
                </div>
                <div className="space-y-3 p-5">
                  {reviews.map((review) => (
                    <div
                      className="rounded-md border border-[#e4eaf0] p-4"
                      key={review.title}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold">{review.title}</p>
                          <p className="mt-1 text-sm text-[#667085]">
                            {review.owner}
                          </p>
                        </div>
                        <span
                          className={[
                            "shrink-0 rounded-md border px-2 py-1 text-xs font-bold",
                            review.tone,
                          ].join(" ")}
                        >
                          {review.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="rounded-lg border border-[#d8e0ea] bg-white p-5">
                <h2 className="text-lg font-bold">Today</h2>
                <div className="mt-4 space-y-4">
                  <div className="flex gap-3">
                    <CalendarClock className="mt-1 h-5 w-5 text-[#1d4ed8]" />
                    <div>
                      <p className="font-semibold">IQAC review meeting</p>
                      <p className="text-sm text-[#667085]">11:30 AM</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <AlertTriangle className="mt-1 h-5 w-5 text-[#b45309]" />
                    <div>
                      <p className="font-semibold">3 overdue evidence files</p>
                      <p className="text-sm text-[#667085]">Action required</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#047857]" />
                    <div>
                      <p className="font-semibold">Civil SAR approved</p>
                      <p className="text-sm text-[#667085]">Ready to export</p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
