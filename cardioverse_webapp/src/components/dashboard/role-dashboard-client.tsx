"use client";

import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { instructorSnapshot, studentSnapshot } from "@/content/mobile-demo";
import { getStoredDemoState } from "@/lib/storage";
import type { UserRole } from "@/lib/types";
import { InstructorDashboard } from "./instructor-dashboard";
import { StudentDashboard } from "./student-dashboard";

type RoleDashboardClientProps = {
  role: UserRole;
};

export function RoleDashboardClient({ role }: RoleDashboardClientProps) {
  const state = getStoredDemoState();
  const initials =
    role === "instruktur"
      ? instructorSnapshot.initials
      : state.currentUser?.name
        ?.split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase() ?? studentSnapshot.initials;

  return (
    <MobileAppShell role={role} active="home" initials={initials}>
      {role === "mahasiswa" ? (
        <StudentDashboard />
      ) : (
        <InstructorDashboard />
      )}
    </MobileAppShell>
  );
}
