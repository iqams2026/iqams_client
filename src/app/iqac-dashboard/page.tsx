import {
  CheckCircle2,
  FileText,
  GraduationCap,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { IqacShell } from "@/components/shared/iqac-shell";

const metrics = [
  {
    detail: "4 awaiting IQAC review",
    icon: FileText,
    label: "SAR Drafts",
    value: "12",
  },
  {
    detail: "NBA criteria mapped",
    icon: ShieldCheck,
    label: "Compliance Score",
    value: "88%",
  },
  {
    detail: "Across active programs",
    icon: GraduationCap,
    label: "Program Evidence",
    value: "64%",
  },
  {
    detail: "Submitted this month",
    icon: Users,
    label: "Faculty Updates",
    value: "31",
  },
];

const reviewQueue = [
  ["Criterion 1 curriculum evidence", "Academic Cell", "Ready"],
  ["Criterion 3 research records", "R&D Office", "Needs review"],
  ["Criterion 5 student progression", "Student Affairs", "Pending"],
  ["Program outcomes mapping", "Department Coordinators", "In progress"],
];

const checklist = [
  "Validate uploaded evidence against NBA criteria",
  "Coordinate pending department submissions",
  "Mark reviewed SAR sections for admin approval",
  "Track compliance gaps for upcoming review meetings",
];

export default async function IqacDashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role === "ADMINISTRATOR") {
    redirect("/dashboard");
  }

  if (session.user.role === "HOD") {
    redirect("/hod-dashboard");
  }

  if (session.user.role === "FACULTY") {
    redirect("/faculty-dashboard");
  }

  if (session.user.role !== "IQAC") {
    redirect("/login");
  }

  return (
    <IqacShell
      title="IQAC Dashboard"
      userName={session.user?.name ?? "IQAC User"}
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
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#dcfce7] text-[#047857]">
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

          <section className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <section className="rounded-lg border border-[#d8e0ea] bg-white">
              <div className="border-b border-[#e4eaf0] px-5 py-4">
                <h2 className="text-lg font-bold">Review Queue</h2>
                <p className="text-sm text-[#667085]">
                  Evidence and SAR sections assigned for IQAC validation.
                </p>
              </div>
              <div className="divide-y divide-[#e4eaf0]">
                {reviewQueue.map(([title, owner, status]) => (
                  <div
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    key={title}
                  >
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="mt-1 text-sm text-[#667085]">{owner}</p>
                    </div>
                    <span className="w-fit rounded-md border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-1 text-xs font-bold text-[#047857]">
                      {status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-[#d8e0ea] bg-white">
              <div className="border-b border-[#e4eaf0] px-5 py-4">
                <h2 className="text-lg font-bold">IQAC Focus</h2>
              </div>
              <div className="space-y-4 p-5">
                {checklist.map((item) => (
                  <div className="flex gap-3" key={item}>
                    <CheckCircle2 className="mt-1 h-5 w-5 text-[#047857]" />
                    <p className="text-sm font-medium text-[#344054]">{item}</p>
                  </div>
                ))}
              </div>
            </section>
          </section>
      </div>
    </IqacShell>
  );
}
