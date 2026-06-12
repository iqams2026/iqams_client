import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { FacultyShell } from "@/components/shared/faculty-shell";
import { CourseFilePage } from "@/features/course-files/components/course-file-page";

export default async function CourseFileRoutePage() {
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
    <FacultyShell title="Course File" userName={session.user?.name ?? "Faculty User"}>
      <CourseFilePage />
    </FacultyShell>
  );
}
