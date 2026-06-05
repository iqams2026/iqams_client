import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { AdminShell } from "@/components/shared/admin-shell";
import { InstitutionsPage } from "@/features/institutions/components/institutions-page";

export default async function InstitutionsRoutePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role === "IQAC") {
    redirect("/iqac-dashboard");
  }

  if (session.user.role !== "ADMINISTRATOR") {
    redirect("/login");
  }

  return (
    <AdminShell
      title="Institutions"
      userName={session.user?.name ?? "Administrator"}
    >
      <InstitutionsPage />
    </AdminShell>
  );
}
