import type { UserRole } from "./types";

export function roleDashboardPath(role: UserRole): string {
  return `/prototype/${role}`;
}
