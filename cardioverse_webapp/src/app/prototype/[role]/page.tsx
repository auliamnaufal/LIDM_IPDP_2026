import { RoleDashboardClient } from "@/components/dashboard/role-dashboard-client";
import type { UserRole } from "@/lib/types";

export default async function RoleDashboardPage({
  params
}: {
  params: Promise<{ role: UserRole }>;
}) {
  const { role } = await params;

  return <RoleDashboardClient role={role} />;
}
