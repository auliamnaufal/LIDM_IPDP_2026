"use client";

import { AppShell } from "@/components/layout/app-shell";
import { getRecommendedModule } from "@/lib/adaptive";
import { getStoredDemoState } from "@/lib/storage";
import type { UserRole } from "@/lib/types";
import { InstructorDashboard } from "./instructor-dashboard";
import { StudentDashboard } from "./student-dashboard";

type RoleDashboardClientProps = {
  role: UserRole;
};

export function RoleDashboardClient({ role }: RoleDashboardClientProps) {
  const state = getStoredDemoState();
  const recommendedModule = getRecommendedModule(state);

  return (
    <AppShell
      title={role === "mahasiswa" ? "Dashboard Mahasiswa" : "Dashboard Instruktur"}
      description="Pantau performa dan pilih modul pembelajaran."
    >
      {role === "mahasiswa" ? (
        <StudentDashboard
          learnerName={state.currentUser?.name ?? "Mahasiswa"}
          recommendedModuleLabel={recommendedModule.toUpperCase()}
          currentStreak={4}
        />
      ) : (
        <InstructorDashboard />
      )}
    </AppShell>
  );
}
