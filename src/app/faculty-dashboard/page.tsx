import {
  AlertTriangle,
  BookOpenCheck,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  FileText,
  GraduationCap,
  UploadCloud,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { FacultyShell } from "@/components/shared/faculty-shell";

const metrics = [
  {
    detail: "Current semester allocation",
    icon: GraduationCap,
    label: "Assigned Courses",
    value: "4",
  },
  {
    detail: "Mapped to program outcomes",
    icon: BookOpenCheck,
    label: "CO Completion",
    value: "82%",
  },
  {
    detail: "Pending upload this week",
    icon: UploadCloud,
    label: "Evidence Tasks",
    value: "6",
  },
  {
    detail: "Internal marks captured",
    icon: ClipboardList,
    label: "Assessment Status",
    value: "74%",
  },
];

const courseRows = [
  ["Data Structures", "Semester 3", "CO map ready", "92%"],
  ["Database Systems", "Semester 5", "Attainment pending", "76%"],
  ["Web Technologies", "Semester 5", "Evidence needed", "68%"],
  ["Project Phase I", "Semester 7", "Review notes added", "81%"],
];

const evidenceTasks = [
  ["Course file", "Upload signed lesson plan", "Due today"],
  ["Assessment proof", "Add internal test samples", "Pending"],
  ["Outcome mapping", "Confirm CO-PO matrix", "In review"],
  ["Project records", "Attach evaluation rubrics", "Ready"],
];

const focusItems = [
  "Upload missing course evidence before HOD review",
  "Finalize CO attainment for Database Systems",
  "Review student project rubrics for completeness",
  "Confirm syllabus coverage before the weekly department meeting",
];

export default async function FacultyDashboardPage() {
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

  if (session.user.role === "HOD") {
    redirect("/hod-dashboard");
  }

  if (session.user.role !== "FACULTY") {
    redirect("/login");
  }

  return (
    <FacultyShell
      title="Faculty Dashboard"
      userName={session.user?.name ?? "Faculty User"}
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
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#e0e7ff] text-[#4f46e5]">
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

        <section className="mt-6 grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Course Workbench</h2>
              <p className="text-sm text-[#667085]">
                Current course records, outcome mapping, and completion status.
              </p>
            </div>
            <div className="divide-y divide-[#e4eaf0]">
              {courseRows.map(([course, semester, status, progress]) => (
                <div
                  className="grid gap-3 px-5 py-4 sm:grid-cols-[1fr_auto_auto] sm:items-center"
                  key={course}
                >
                  <div>
                    <p className="font-semibold">{course}</p>
                    <p className="mt-1 text-sm text-[#667085]">{semester}</p>
                  </div>
                  <span className="w-fit rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-2 py-1 text-xs font-bold text-[#4338ca]">
                    {status}
                  </span>
                  <p className="text-sm font-bold text-[#4f46e5]">{progress}</p>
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
                <CalendarClock className="mt-1 h-5 w-5 text-[#4f46e5]" />
                <div>
                  <p className="font-semibold">Course file check-in</p>
                  <p className="text-sm text-[#667085]">12:00 PM</p>
                </div>
              </div>
              <div className="flex gap-3">
                <AlertTriangle className="mt-1 h-5 w-5 text-[#b45309]" />
                <div>
                  <p className="font-semibold">2 evidence uploads overdue</p>
                  <p className="text-sm text-[#667085]">Needs attention</p>
                </div>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 text-[#047857]" />
                <div>
                  <p className="font-semibold">CO matrix reviewed</p>
                  <p className="text-sm text-[#667085]">Ready for HOD</p>
                </div>
              </div>
            </div>
          </section>
        </section>

        <section className="mt-6 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Evidence Worklist</h2>
              <p className="text-sm text-[#667085]">
                Uploads and documents needed for department review.
              </p>
            </div>
            <div className="space-y-3 p-5">
              {evidenceTasks.map(([title, description, status]) => (
                <div className="rounded-md border border-[#e4eaf0] p-4" key={title}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="mt-1 text-sm text-[#667085]">
                        {description}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[#c7d2fe] bg-[#eef2ff] px-2 py-1 text-xs font-bold text-[#4338ca]">
                      {status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[#d8e0ea] bg-white">
            <div className="border-b border-[#e4eaf0] px-5 py-4">
              <h2 className="text-lg font-bold">Faculty Focus</h2>
            </div>
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {focusItems.map((item) => (
                <div
                  className="flex gap-3 rounded-md border border-[#e4eaf0] p-4"
                  key={item}
                >
                  <FileText className="mt-1 h-5 w-5 text-[#4f46e5]" />
                  <p className="text-sm font-medium text-[#344054]">{item}</p>
                </div>
              ))}
            </div>
          </section>
        </section>
      </div>
    </FacultyShell>
  );
}
