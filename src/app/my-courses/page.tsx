import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { FacultyShell } from "@/components/shared/faculty-shell";
import { MyCoursesPage } from "@/features/courses/components/my-courses-page";

export default async function MyCoursesRoutePage() {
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
    <FacultyShell title="My Courses" userName={session.user?.name ?? "Faculty User"}>
      <MyCoursesPage />
    </FacultyShell>
  );
}
