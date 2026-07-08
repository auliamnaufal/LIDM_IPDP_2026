import type { DemoState, ModuleKey, UserRole } from "./types";
import { validateDemoLogin } from "./auth";
import { roleDashboardPath } from "./routes";
import { getStoredDemoState, saveDemoState } from "./storage";

export function ensureDemoState(): DemoState {
  const state = getStoredDemoState();
  saveDemoState(state);
  return state;
}

export function setActiveRole(role: UserRole): DemoState {
  const nextState = {
    ...getStoredDemoState(),
    activeRole: role,
    lastVisitedPath: roleDashboardPath(role)
  };

  saveDemoState(nextState);
  return nextState;
}

export function loginWithDemoAccount(email: string, password: string) {
  const account = validateDemoLogin(email, password);

  if (!account) {
    return null;
  }

  const nextState = {
    ...getStoredDemoState(),
    activeRole: account.role,
    currentUser: {
      email: account.email,
      role: account.role,
      name: account.name
    },
    lastVisitedPath: roleDashboardPath(account.role)
  };

  saveDemoState(nextState);
  return nextState;
}

export function logoutDemoAccount() {
  const current = getStoredDemoState();
  const nextState = {
    ...current,
    currentUser: null,
    lastVisitedPath: "/"
  };

  saveDemoState(nextState);
  return nextState;
}

export function markOnboardingSeen(moduleKey: string): DemoState {
  const current = getStoredDemoState();
  const nextState = {
    ...current,
    viewedOnboarding: Array.from(
      new Set([...current.viewedOnboarding, moduleKey]),
    )
  };

  saveDemoState(nextState);
  return nextState;
}

export function recordModuleAttempt(
  moduleKey: ModuleKey,
  score: number,
  weakTopics: string[],
): DemoState {
  const current = getStoredDemoState();
  const nextState = {
    ...current,
    moduleProgress: {
      ...current.moduleProgress,
      [moduleKey]: {
        completed: current.moduleProgress[moduleKey].completed + 1,
        score,
        weakTopics
      }
    },
    recentActivity: [
      {
        id: `${moduleKey}-${current.moduleProgress[moduleKey].completed + 1}`,
        label: moduleKey === "wavemap" ? "Latihan WAVEMAP selesai" : "Kasus WAVEREAD selesai",
        moduleKey,
        score
      },
      ...current.recentActivity
    ].slice(0, 5)
  };

  saveDemoState(nextState);
  return nextState;
}
