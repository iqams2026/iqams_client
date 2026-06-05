import {
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  FileText,
  GraduationCap,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { SignOutButton } from "@/components/shared/sign-out-button";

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

  if (session.user.role !== "IQAC") {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#eef3f7] text-[#172033]">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-[#d8e0ea] bg-white lg:block">
        <div className="flex h-20 items-center gap-3 border-b border-[#e4eaf0] px-6">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#047857] text-xl font-bold text-white">
            Q
          </div>
          <div>
            <p className="text-lg font-bold">IQAMS</p>
            <p className="text-sm text-[#667085]">IQAC Console</p>
          </div>
        </div>

        <nav className="space-y-1 px-4 py-6">
          {[
            ["Dashboard", BarChart3],
            ["SAR Review", FileCheck2],
            ["Evidence Queue", ClipboardList],
            ["Compliance", ShieldCheck],
          ].map(([label, Icon]) => (
            <div
              className={[
                "flex h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-semibold",
                label === "Dashboard"
                  ? "bg-[#047857] text-white"
                  : "text-[#465366]",
              ].join(" ")}
              key={label as string}
            >
              <Icon className="h-5 w-5" />
              {label as string}
            </div>
          ))}
        </nav>
      </aside>

      <section className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-[#d8e0ea] bg-white/95 backdrop-blur">
          <div className="flex h-20 items-center justify-between gap-4 px-5 sm:px-8">
            <div>
              <h1 className="text-2xl font-bold tracking-normal">
                IQAC Dashboard
              </h1>
              <p className="text-sm text-[#667085]">
                Welcome back, {session.user?.name ?? "IQAC User"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden h-11 w-80 items-center gap-2 rounded-md border border-[#d8e0ea] bg-[#f8fafc] px-3 md:flex">
                <Search className="h-4 w-4 text-[#667085]" />
                <span className="text-sm text-[#667085]">Search reviews</span>
              </div>
              <SignOutButton />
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
      </section>
    </main>
  );
}
