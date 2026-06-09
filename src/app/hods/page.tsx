import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

import { authOptions } from "@/auth";
import { IqacShell } from "@/components/shared/iqac-shell";
import { HodsPage } from "@/features/hods/components/hods-page";

export default async function HodsRoutePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  if (session.user.role !== "IQAC") {
    redirect("/dashboard");
  }

  return (
    <IqacShell
      title="HOD Management"
      userName={session.user?.name ?? "IQAC User"}
    >
      <HodsPage />
    </IqacShell>
  );
}
