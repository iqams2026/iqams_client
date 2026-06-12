import {
  AlertTriangle,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  Users,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { HodShell } from "@/components/shared/hod-shell";

const metrics = [
  {
    detail: "2 pending syllabus checks",
    icon: GraduationCap,
    label: "Active Courses",
    value: "3",
  },
  {
    detail: "Mapped for current semester",
    icon: BookOpenCheck,
    label: "CO/PO Coverage",
    value: "86%",
  },
  {
    detail: "8 evidence files need review",
    icon: ClipboardList,
    label: "Evidence Progress",
    value: "71%",
  },
  {
    detail: "Faculty records updated",
    icon: Users,
    label: "Faculty Updates",
    value: "24",
  },
];

const evidenceQueue = [
  ["Course file audit", "Semester 5", "Needs upload"],
  ["PO attainment sheet", "B.Tech CSE", "In review"],
  ["Faculty publication proof", "Research", "Ready"],
  ["Student project samples", "Final year", "Pending"],
];

const attainmentRows = [
  ["Program Outcomes", "82%", "On track"],
  ["Course Outcomes", "88%", "Strong"],
  ["Project Assessment", "76%", "Review"],
  ["Exit Survey", "69%", "Attention"],
];

const actionItems = [
  "Approve pending faculty evidence before IQAC review",
  "Confirm CO mapping for newly added elective courses",
  "Send missing project files to department coordinators",
  "Review low-scoring outcome survey comments",
];

export default async function HodDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role === "ADMINISTRATOR") {
    redirect("/dashboard");
  }

  if (session.user.role === "IQAC") {
    redirect("/iqac-dashboard");
  }

  if (session.user.role === "FACULTY") {
    redirect("/faculty-dashboard");
  }

  if (session.user.role !== "HOD") {
    redirect("/login");
  }

  return (
    <HodShell
      title="HOD Dashboard"
      userName={session.user?.name ?? "HOD User"}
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
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#ffedd5] text-[#9a3412]">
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

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Department Evidence</h2>
              <p className="text-sm text-[#667085]">
                Files and records moving toward IQAC validation.
              </p>
            </div>
            <div className="divide-y divide-[#e4eaf0]">
              {evidenceQueue.map(([title, owner, status]) => (
                <div
                  className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                  key={title}
                >
                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="mt-1 text-sm text-[#667085]">{owner}</p>
                  </div>
                  <span className="w-fit rounded-md border border-[#fed7aa] bg-[#fff7ed] px-2 py-1 text-xs font-bold text-[#9a3412]">
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Today</h2>
            </div>
            <div className="space-y-4 p-5">
              <div className="flex gap-3">
                <CalendarClock className="mt-1 h-5 w-5 text-[#9a3412]" />
                <div>
                  <p className="font-semibold">Department review meeting</p>
                  <p className="text-sm text-[#667085]">2:30 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <AlertTriangle className="mt-1 h-5 w-5 text-[#b45309]" />
                <div>
                  <p className="font-semibold">8 evidence files pending</p>
                  <p className="text-sm text-[#667085]">Needs action</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-[#047857]" />
                <div>
                  <p className="font-semibold">CO mapping reviewed</p>
                  <p className="text-sm text-[#667085]">Ready for IQAC</p>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Outcome Health</h2>
              <p className="text-sm text-[#667085]">
                Snapshot of department-level attainment work.
              </p>
            </div>
            <div className="space-y-3 p-5">
              {attainmentRows.map(([label, value, status]) => (
                <div className="rounded-md border border-[#e4eaf0] p-4" key={label}>
                  <div className="flex items-center justify-between">
                    <p className="font-semibold">{label}</p>
                    <p className="text-sm font-bold text-[#9a3412]">{value}</p>
                  </div>
                  <p className="mt-2 text-sm text-[#667085]">{status}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">HOD Focus</h2>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {actionItems.map((item) => (
                <div className="flex gap-3 rounded-md border border-[#e4eaf0] p-4" key={item}>
                  <FileText className="mt-1 h-5 w-5 text-[#9a3412]" />
                  <p className="text-sm font-medium text-[#344054]">{item}</p>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>
    </HodShell>
  );
}
