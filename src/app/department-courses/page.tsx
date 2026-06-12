import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { HodShell } from "@/components/shared/hod-shell";
import { CoursesPage } from "@/features/courses/components/courses-page";

export default async function DepartmentCoursesRoutePage() {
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
    <HodShell title="Courses" userName={session.user?.name ?? "HOD User"}>
      <CoursesPage />
    </HodShell>
  );
}
