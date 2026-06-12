import {
  Activity,
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { AdminShell } from "@/components/shared/admin-shell";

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

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role === "IQAC") {
    redirect("/iqac-dashboard");
  }

  if (session.user.role === "HOD") {
    redirect("/hod-dashboard");
  }

  if (session.user.role === "FACULTY") {
    redirect("/faculty-dashboard");
  }

  if (session.user.role !== "ADMINISTRATOR") {
    redirect("/login");
  }

  return (
    <AdminShell
      title="Admin Dashboard"
      userName={session.user?.name ?? "Administrator"}
    >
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
    </AdminShell>
  );
}
