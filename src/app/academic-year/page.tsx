import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { IqacShell } from "@/components/shared/iqac-shell";
import { AcademicYearPage } from "@/features/academic-years/components/academic-year-page";

export default async function AcademicYearRoutePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "IQAC") {
    redirect("/dashboard");
  }

  return (
    <IqacShell title="Academic Year" userName={session.user?.name ?? "IQAC User"}>
      <AcademicYearPage />
    </IqacShell>
  );
}
