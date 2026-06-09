import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { IqacShell } from "@/components/shared/iqac-shell";
import { DepartmentsPage } from "@/features/departments/components/departments-page";

export default async function DepartmentsRoutePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "IQAC") {
    redirect("/dashboard");
  }

  return (
    <IqacShell
      title="Department Management"
      userName={session.user?.name ?? "IQAC User"}
    >
      <DepartmentsPage />
    </IqacShell>
  );
}
