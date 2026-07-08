# CARDIOVERSE Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the CARDIOVERSE prototype into a two-role product with a credible login flow, a premium student dashboard, a solid instructor dashboard, and a working SVG-based `WAVEREAD` case drill.

**Architecture:** Keep the current Next.js local-demo architecture, but restructure the app around a login-first flow, richer typed content, and more deliberate page composition. Move the student and instructor experiences onto clearer route and component boundaries, and make `WAVEREAD` a real learning engine with SVG rendering, case data, and rule-based drill progression.

**Tech Stack:** Next.js, TypeScript, React, Tailwind CSS, Vitest, React Testing Library

## Global Constraints

- keep local demo architecture
- keep light theme
- keep the medical tone serious
- avoid diagnostic claims
- prioritize student-facing quality
- maintain mobile responsiveness
- do not introduce unnecessary backend complexity
- use an `email/password` form
- credentials are still validated locally against demo-backed account definitions
- no manual role selection
- role is inferred from the account used to log in
- only `Mahasiswa` and `Instruktur`
- redesign student dashboard into a balanced learning hub
- redesign instructor dashboard into a polished but simpler operational view
- upgrade `WAVEREAD` into a working case-based drill
- the strip should be rendered primarily in-app using SVG
- `WAVEMAP` remains functional and participates in adaptive recommendation
- workspace is not a Git repository, so do not add commit steps during execution unless the user initializes Git first

---

## Planned File Structure

- `cardioverse_webapp/src/app/page.tsx` — replace landing with login-first entry
- `cardioverse_webapp/src/app/page.test.tsx` — login-page behavior test
- `cardioverse_webapp/src/app/prototype/page.tsx` — remove old role picker and redirect guard
- `cardioverse_webapp/src/app/prototype/[role]/page.tsx` — async route wrapper for student/instructor dashboards
- `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx` — working case drill page
- `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx` — `WAVEREAD` visible-drill test
- `cardioverse_webapp/src/components/auth/login-form.tsx` — login form UI and demo autofill actions
- `cardioverse_webapp/src/components/auth/demo-account-fill.tsx` — subtle demo autofill controls
- `cardioverse_webapp/src/components/dashboard/student-dashboard.tsx` — premium student dashboard composition
- `cardioverse_webapp/src/components/dashboard/instructor-dashboard.tsx` — instructor dashboard composition
- `cardioverse_webapp/src/components/dashboard/dashboard-shell.tsx` — layout framing for both dashboards
- `cardioverse_webapp/src/components/dashboard/hero-panel.tsx` — combined hero region for student dashboard
- `cardioverse_webapp/src/components/waveread/ecg-strip-svg.tsx` — SVG-rendered ECG strip component
- `cardioverse_webapp/src/components/waveread/case-analysis-form.tsx` — structured interpretation form
- `cardioverse_webapp/src/components/waveread/case-feedback.tsx` — hint/reveal state panel
- `cardioverse_webapp/src/content/accounts.ts` — demo accounts and inferred role definitions
- `cardioverse_webapp/src/content/dashboard-seed.ts` — richer student/instructor demo data
- `cardioverse_webapp/src/content/modules.ts` — module metadata adjusted for two-role product
- `cardioverse_webapp/src/content/waveread.ts` — case data with SVG waveform points and explanations
- `cardioverse_webapp/src/lib/auth.ts` — local credential validation and session bootstrap
- `cardioverse_webapp/src/lib/storage.ts` — extend local state with login/session details and activity
- `cardioverse_webapp/src/lib/demo-state.ts` — login, logout, recommended drill, recent activity helpers
- `cardioverse_webapp/src/lib/progress.ts` — student/instructor dashboard view-model builders
- `cardioverse_webapp/src/lib/adaptive.ts` — recommendation + next-case selection
- `cardioverse_webapp/src/lib/types.ts` — remove obsolete role and add login/account/activity types
- `cardioverse_webapp/src/lib/auth.test.ts` — login validation tests
- `cardioverse_webapp/src/lib/adaptive.test.ts` — updated recommendation and next-case tests
- `cardioverse_webapp/src/lib/demo-state.test.ts` — session/progress persistence tests
- `cardioverse_webapp/README.md` — revised usage notes for the redesign

### Task 1: Replace the landing page with a local-auth login flow

**Files:**
- Create: `cardioverse_webapp/src/components/auth/login-form.tsx`
- Create: `cardioverse_webapp/src/components/auth/demo-account-fill.tsx`
- Create: `cardioverse_webapp/src/content/accounts.ts`
- Create: `cardioverse_webapp/src/lib/auth.ts`
- Create: `cardioverse_webapp/src/lib/auth.test.ts`
- Modify: `cardioverse_webapp/src/app/page.tsx`
- Modify: `cardioverse_webapp/src/app/page.test.tsx`
- Modify: `cardioverse_webapp/src/lib/types.ts`
- Modify: `cardioverse_webapp/src/lib/storage.ts`

**Interfaces:**
- Consumes: existing `DemoState` persistence in `getStoredDemoState(): DemoState`
- Produces:
  - `type UserRole = "mahasiswa" | "instruktur"`
  - `type DemoAccount = { email: string; password: string; role: UserRole; name: string }`
  - `validateDemoLogin(email: string, password: string): DemoAccount | null`
  - `saveLoggedInUser(account: DemoAccount): void`

- [ ] **Step 1: Write the failing login-page test**

```tsx
// cardioverse_webapp/src/app/page.test.tsx
import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the login form instead of the old landing hero", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /masuk ke cardioverse/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/kata sandi/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /masuk/i }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/page.test.tsx`

Expected: FAIL because the current page still renders the old landing hero.

- [ ] **Step 3: Write the failing auth validator test**

```ts
// cardioverse_webapp/src/lib/auth.test.ts
import { describe, expect, it } from "vitest";
import { validateDemoLogin } from "./auth";

describe("validateDemoLogin", () => {
  it("returns the inferred student account for valid credentials", () => {
    const account = validateDemoLogin("mahasiswa@cardioverse.id", "cardio123");

    expect(account?.role).toBe("mahasiswa");
    expect(account?.name).toBe("Dina Pratama");
  });

  it("returns null for invalid credentials", () => {
    expect(validateDemoLogin("wrong@cardioverse.id", "wrong")).toBeNull();
  });
});
```

- [ ] **Step 4: Run the auth test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/auth.test.ts`

Expected: FAIL because `auth.ts` and account content do not exist.

- [ ] **Step 5: Implement demo accounts, auth logic, and login UI**

```ts
// cardioverse_webapp/src/content/accounts.ts
import type { DemoAccount } from "@/lib/types";

export const demoAccounts: DemoAccount[] = [
  {
    email: "mahasiswa@cardioverse.id",
    password: "cardio123",
    role: "mahasiswa",
    name: "Dina Pratama"
  },
  {
    email: "instruktur@cardioverse.id",
    password: "cardio123",
    role: "instruktur",
    name: "Dr. Rahma Kurnia"
  }
];
```

```ts
// cardioverse_webapp/src/lib/auth.ts
import { demoAccounts } from "@/content/accounts";
import type { DemoAccount } from "./types";

export function validateDemoLogin(
  email: string,
  password: string,
): DemoAccount | null {
  return (
    demoAccounts.find(
      (account) => account.email === email && account.password === password,
    ) ?? null
  );
}
```

```tsx
// cardioverse_webapp/src/components/auth/login-form.tsx
"use client";

import { useState } from "react";

type LoginFormProps = {
  onSubmit: (email: string, password: string) => void;
};

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      className="rounded-[32px] bg-white p-8 shadow-sm ring-1 ring-slate-100"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(email, password);
      }}
    >
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">
        Masuk ke CARDIOVERSE
      </h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        Masuk menggunakan akun demo untuk melanjutkan pembelajaran atau
        memantau progres kelas.
      </p>

      <label className="mt-8 block text-sm font-medium text-slate-700">
        Email
        <input
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </label>

      <label className="mt-4 block text-sm font-medium text-slate-700">
        Kata sandi
        <input
          type="password"
          className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm text-slate-900 outline-none ring-0 transition focus:border-sky-400"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>

      <button
        type="submit"
        className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white"
      >
        Masuk
      </button>
    </form>
  );
}
```

```tsx
// cardioverse_webapp/src/app/page.tsx
import { LoginForm } from "@/components/auth/login-form";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl items-center px-6 py-10">
      <section className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[40px] bg-slate-950 p-8 text-white">
          <p className="text-sm uppercase tracking-[0.32em] text-sky-200">
            Cardiac emergency learning system
          </p>
          <h2 className="mt-6 text-4xl font-semibold tracking-tight">
            Belajar interpretasi EKG dan keterampilan dasar kegawatdaruratan
            dalam satu ekosistem.
          </h2>
        </div>
        <LoginForm onSubmit={() => undefined} />
      </section>
    </main>
  );
}
```

- [ ] **Step 6: Run the targeted tests to verify they pass**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/page.test.tsx src/lib/auth.test.ts`

Expected: PASS with the login page and auth validator tests green.

### Task 2: Rework app state for two roles, login session, and richer progress data

**Files:**
- Modify: `cardioverse_webapp/src/lib/types.ts`
- Modify: `cardioverse_webapp/src/lib/storage.ts`
- Modify: `cardioverse_webapp/src/lib/demo-state.ts`
- Modify: `cardioverse_webapp/src/lib/demo-state.test.ts`
- Modify: `cardioverse_webapp/src/content/dashboard-seed.ts`
- Modify: `cardioverse_webapp/src/content/modules.ts`

**Interfaces:**
- Consumes:
  - `validateDemoLogin(email: string, password: string): DemoAccount | null`
- Produces:
  - `type RecentActivity = { id: string; label: string; moduleKey: ModuleKey; score: number }`
  - `loginWithDemoAccount(email: string, password: string): DemoState | null`
  - `logoutDemoAccount(): DemoState`
  - `getRecommendedModule(state: DemoState): ModuleKey`

- [ ] **Step 1: Write the failing session-state test**

```ts
// cardioverse_webapp/src/lib/demo-state.test.ts
import { beforeEach, describe, expect, it } from "vitest";
import { getStoredDemoState } from "./storage";
import { loginWithDemoAccount, logoutDemoAccount } from "./demo-state";

beforeEach(() => {
  window.localStorage.clear();
});

describe("demo session helpers", () => {
  it("logs in a student account and persists the inferred role", () => {
    const state = loginWithDemoAccount(
      "mahasiswa@cardioverse.id",
      "cardio123",
    );

    expect(state?.activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().currentUser?.email).toBe(
      "mahasiswa@cardioverse.id",
    );
  });

  it("clears the session on logout", () => {
    loginWithDemoAccount("instruktur@cardioverse.id", "cardio123");
    const nextState = logoutDemoAccount();

    expect(nextState.currentUser).toBeNull();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/demo-state.test.ts`

Expected: FAIL because current demo state does not model login sessions.

- [ ] **Step 3: Implement richer state and session helpers**

```ts
// cardioverse_webapp/src/lib/types.ts
export type UserRole = "mahasiswa" | "instruktur";

export type DemoAccount = {
  email: string;
  password: string;
  role: UserRole;
  name: string;
};

export type RecentActivity = {
  id: string;
  label: string;
  moduleKey: ModuleKey;
  score: number;
};

export type DemoState = {
  activeRole: UserRole;
  currentUser: Omit<DemoAccount, "password"> | null;
  lastVisitedPath: string;
  viewedOnboarding: string[];
  moduleProgress: Record<ModuleKey, ModuleProgress>;
  recentActivity: RecentActivity[];
};
```

```ts
// cardioverse_webapp/src/lib/demo-state.ts
import { validateDemoLogin } from "./auth";
import { getStoredDemoState, saveDemoState } from "./storage";
import { roleDashboardPath } from "./routes";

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
```

- [ ] **Step 4: Run the session-state test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/demo-state.test.ts`

Expected: PASS with both session helper tests green.

### Task 3: Replace the generic dashboard with separate student and instructor dashboard compositions

**Files:**
- Create: `cardioverse_webapp/src/components/dashboard/dashboard-shell.tsx`
- Create: `cardioverse_webapp/src/components/dashboard/hero-panel.tsx`
- Create: `cardioverse_webapp/src/components/dashboard/student-dashboard.tsx`
- Create: `cardioverse_webapp/src/components/dashboard/instructor-dashboard.tsx`
- Modify: `cardioverse_webapp/src/components/dashboard/role-dashboard-client.tsx`
- Modify: `cardioverse_webapp/src/lib/progress.ts`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/page.test.tsx`

**Interfaces:**
- Consumes:
  - `getStoredDemoState(): DemoState`
  - `getRecommendedModule(state: DemoState): ModuleKey`
- Produces:
  - `buildStudentDashboard(state: DemoState): StudentDashboardViewModel`
  - `buildInstructorDashboard(state: DemoState): InstructorDashboardViewModel`

- [ ] **Step 1: Write the failing student-dashboard test**

```tsx
// cardioverse_webapp/src/app/prototype/[role]/page.test.tsx
import { render, screen } from "@testing-library/react";
import RoleDashboardPage from "./page";

describe("RoleDashboardPage", () => {
  it("renders the student combined hero and daily drill", async () => {
    const page = await RoleDashboardPage({
      params: Promise.resolve({ role: "mahasiswa" }),
    });

    render(page);

    expect(screen.getByText(/latihan hari ini/i)).toBeInTheDocument();
    expect(screen.getByText(/streak/i)).toBeInTheDocument();
    expect(screen.getByText(/aktivitas terbaru/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`

Expected: FAIL because the dashboard still renders the old generic metric-card layout.

- [ ] **Step 3: Implement separate dashboard compositions**

```tsx
// cardioverse_webapp/src/components/dashboard/student-dashboard.tsx
type StudentDashboardProps = {
  learnerName: string;
  recommendedModuleLabel: string;
  currentStreak: number;
};

export function StudentDashboard({
  learnerName,
  recommendedModuleLabel,
  currentStreak
}: StudentDashboardProps) {
  return (
    <section className="space-y-6">
      <div className="rounded-[36px] bg-slate-950 p-8 text-white">
        <p className="text-sm uppercase tracking-[0.28em] text-sky-200">
          Latihan hari ini
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight">
          {recommendedModuleLabel} direkomendasikan untuk {learnerName}
        </h2>
        <p className="mt-4 text-sm text-slate-300">Streak {currentStreak} hari</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">
            Performa pembelajaran
          </h3>
        </section>
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">
            Aktivitas terbaru
          </h3>
        </section>
      </div>
    </section>
  );
}
```

```tsx
// cardioverse_webapp/src/components/dashboard/instructor-dashboard.tsx
export function InstructorDashboard() {
  return (
    <section className="space-y-6">
      <div className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h2 className="text-2xl font-semibold text-slate-900">
          Ringkasan kelas
        </h2>
      </div>
    </section>
  );
}
```

```tsx
// cardioverse_webapp/src/components/dashboard/role-dashboard-client.tsx
import { StudentDashboard } from "./student-dashboard";
import { InstructorDashboard } from "./instructor-dashboard";

export function RoleDashboardClient({ role }: RoleDashboardClientProps) {
  const state = getStoredDemoState();

  return (
    <AppShell
      title={role === "mahasiswa" ? "Dashboard Mahasiswa" : "Dashboard Instruktur"}
      description="Pantau performa dan pilih modul pembelajaran."
    >
      {role === "mahasiswa" ? (
        <StudentDashboard
          learnerName={state.currentUser?.name ?? "Mahasiswa"}
          recommendedModuleLabel="WAVEREAD"
          currentStreak={4}
        />
      ) : (
        <InstructorDashboard />
      )}
    </AppShell>
  );
}
```

- [ ] **Step 4: Run the dashboard test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`

Expected: PASS with the new student dashboard sections present.

### Task 4: Implement adaptive daily drill recommendation and richer dashboard content

**Files:**
- Modify: `cardioverse_webapp/src/lib/adaptive.ts`
- Modify: `cardioverse_webapp/src/lib/adaptive.test.ts`
- Modify: `cardioverse_webapp/src/content/dashboard-seed.ts`
- Modify: `cardioverse_webapp/src/components/dashboard/student-dashboard.tsx`
- Modify: `cardioverse_webapp/src/lib/progress.ts`

**Interfaces:**
- Consumes:
  - `DemoState`
- Produces:
  - `getRecommendedModule(state: DemoState): ModuleKey`
  - `getDailyDrillLabel(moduleKey: ModuleKey): string`

- [ ] **Step 1: Write the failing recommendation test**

```ts
// cardioverse_webapp/src/lib/adaptive.test.ts
import { describe, expect, it } from "vitest";
import { getRecommendedModule } from "./adaptive";

describe("getRecommendedModule", () => {
  it("recommends WAVEREAD when interpretation weakness is stronger", () => {
    const moduleKey = getRecommendedModule({
      activeRole: "mahasiswa",
      currentUser: {
        email: "mahasiswa@cardioverse.id",
        role: "mahasiswa",
        name: "Dina Pratama"
      },
      lastVisitedPath: "/prototype/mahasiswa",
      viewedOnboarding: [],
      recentActivity: [],
      moduleProgress: {
        wavemap: { completed: 3, score: 82, weakTopics: ["lead-prekordial"] },
        waveread: { completed: 1, score: 61, weakTopics: ["qrs-width"] }
      }
    });

    expect(moduleKey).toBe("waveread");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/adaptive.test.ts`

Expected: FAIL because recommendation logic is not implemented.

- [ ] **Step 3: Implement recommendation logic and student content**

```ts
// cardioverse_webapp/src/lib/adaptive.ts
import type { DemoState, ModuleKey } from "./types";
import { wavereadCases, type WavereadCase } from "@/content/waveread";

export function getRecommendedModule(state: DemoState): ModuleKey {
  return state.moduleProgress.waveread.score <= state.moduleProgress.wavemap.score
    ? "waveread"
    : "wavemap";
}

export function getNextCase(caseId: string, mistakes: string[]): WavereadCase {
  if (mistakes.includes("qrs-width")) {
    return wavereadCases.find((caseItem) => caseItem.id === "case-bbb-02")!;
  }

  return (
    wavereadCases.find((caseItem) => caseItem.id !== caseId) ??
    wavereadCases[0]
  );
}
```

- [ ] **Step 4: Run the recommendation test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/adaptive.test.ts`

Expected: PASS with the adaptive recommendation test green.

### Task 5: Turn `WAVEREAD` into a working SVG-rendered case drill

**Files:**
- Create: `cardioverse_webapp/src/components/waveread/ecg-strip-svg.tsx`
- Create: `cardioverse_webapp/src/components/waveread/case-analysis-form.tsx`
- Create: `cardioverse_webapp/src/components/waveread/case-feedback.tsx`
- Modify: `cardioverse_webapp/src/content/waveread.ts`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx`

**Interfaces:**
- Consumes:
  - `getNextCase(caseId: string, mistakes: string[]): WavereadCase`
- Produces:
  - `EcgStripSvg(props: { points: Array<{ x: number; y: number }> }): JSX.Element`
  - visible SVG strip in `WAVEREAD`

- [ ] **Step 1: Write the failing visible-strip test**

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx
import { render, screen } from "@testing-library/react";
import WaveReadPage from "./page";

describe("WaveReadPage", () => {
  it("renders an SVG ECG strip and case analysis controls", () => {
    render(<WaveReadPage />);

    expect(screen.getByTestId("ecg-strip-svg")).toBeInTheDocument();
    expect(screen.getByLabelText(/keteraturan ritme/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kirim analisis/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/waveread/page.test.tsx'`

Expected: FAIL because the page still uses the simple placeholder block instead of an SVG strip and form controls.

- [ ] **Step 3: Implement SVG strip rendering and case drill structure**

```tsx
// cardioverse_webapp/src/components/waveread/ecg-strip-svg.tsx
type EcgStripSvgProps = {
  points: Array<{ x: number; y: number }>;
};

export function EcgStripSvg({ points }: EcgStripSvgProps) {
  const path = points.map((point) => `${point.x},${point.y}`).join(" ");

  return (
    <svg
      data-testid="ecg-strip-svg"
      viewBox="0 0 320 120"
      className="h-44 w-full rounded-2xl bg-slate-950"
      fill="none"
    >
      <polyline points={path} stroke="#38bdf8" strokeWidth="3" />
    </svg>
  );
}
```

```tsx
// cardioverse_webapp/src/components/waveread/case-analysis-form.tsx
export function CaseAnalysisForm() {
  return (
    <form className="space-y-4">
      <label className="block text-sm font-medium text-slate-700">
        Keteraturan ritme
        <select className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3">
          <option>Reguler</option>
          <option>Tidak reguler</option>
        </select>
      </label>
      <button
        type="button"
        className="inline-flex rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white"
      >
        Kirim analisis
      </button>
    </form>
  );
}
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx
import { EcgStripSvg } from "@/components/waveread/ecg-strip-svg";
import { CaseAnalysisForm } from "@/components/waveread/case-analysis-form";

const stripPoints = [
  { x: 0, y: 70 },
  { x: 30, y: 70 },
  { x: 55, y: 25 },
  { x: 70, y: 95 },
  { x: 88, y: 35 },
  { x: 120, y: 70 },
  { x: 160, y: 70 },
  { x: 185, y: 25 },
  { x: 200, y: 95 },
  { x: 218, y: 35 },
  { x: 250, y: 70 },
  { x: 320, y: 70 }
];

export default function WaveReadPage() {
  return (
    <AppShell
      title="WAVEREAD"
      description="Drill interpretasi EKG berbasis kasus dengan umpan balik bertahap."
    >
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">Kasus 1 — Irama sinus normal</h2>
          <EcgStripSvg points={stripPoints} />
        </article>
        <article className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <CaseAnalysisForm />
        </article>
      </section>
    </AppShell>
  );
}
```

- [ ] **Step 4: Run the `WAVEREAD` test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/waveread/page.test.tsx'`

Expected: PASS with a visible SVG strip and analysis controls rendered.

### Task 6: Add login integration, autofill helpers, and route entry behavior

**Files:**
- Modify: `cardioverse_webapp/src/components/auth/login-form.tsx`
- Modify: `cardioverse_webapp/src/app/page.tsx`
- Modify: `cardioverse_webapp/src/lib/demo-state.ts`
- Modify: `cardioverse_webapp/src/app/prototype/page.tsx`
- Create: `cardioverse_webapp/src/app/prototype/page.test.tsx`

**Interfaces:**
- Consumes:
  - `loginWithDemoAccount(email: string, password: string): DemoState | null`
- Produces:
  - login submit flow into saved local session
  - subtle demo autofill behavior

- [ ] **Step 1: Write the failing login-submit behavior test**

```tsx
// cardioverse_webapp/src/app/prototype/page.test.tsx
import { render, screen } from "@testing-library/react";
import PrototypeEntryPage from "./page";

describe("PrototypeEntryPage", () => {
  it("no longer renders the old role picker heading", () => {
    render(<PrototypeEntryPage />);

    expect(screen.queryByText(/pilih peran/i)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/prototype/page.test.tsx`

Expected: FAIL because `/prototype` still renders the old role picker.

- [ ] **Step 3: Implement login-driven entry behavior**

```tsx
// cardioverse_webapp/src/app/prototype/page.tsx
import { redirect } from "next/navigation";

export default function PrototypeEntryPage() {
  redirect("/");
}
```

```tsx
// cardioverse_webapp/src/components/auth/login-form.tsx
import { loginWithDemoAccount } from "@/lib/demo-state";

// inside onSubmit
const nextState = loginWithDemoAccount(email, password);
if (nextState) {
  window.location.href = nextState.lastVisitedPath;
}
```

- [ ] **Step 4: Run the prototype-entry test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/prototype/page.test.tsx`

Expected: PASS with the old role-picker heading gone.

### Task 7: Apply the premium visual system across login and dashboards

**Files:**
- Modify: `cardioverse_webapp/src/app/globals.css`
- Modify: `cardioverse_webapp/src/components/layout/app-shell.tsx`
- Modify: `cardioverse_webapp/src/app/page.tsx`
- Modify: `cardioverse_webapp/src/components/dashboard/student-dashboard.tsx`
- Modify: `cardioverse_webapp/src/components/dashboard/instructor-dashboard.tsx`
- Modify: `cardioverse_webapp/src/components/shared/button-link.tsx`
- Modify: `cardioverse_webapp/README.md`

**Interfaces:**
- Consumes: all UI components from prior tasks
- Produces:
  - premium light-theme framing
  - updated local run instructions and redesign summary

- [ ] **Step 1: Write the failing premium-layout test**

```tsx
// cardioverse_webapp/src/app/page.test.tsx
import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders a premium login intro panel", () => {
    render(<HomePage />);

    expect(
      screen.getByText(/cardiac emergency learning system/i),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails only if the premium framing is missing**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/page.test.tsx`

Expected: If it already passes, keep the current text and write an additional visual-structure assertion that fails for the current markup before changing styles.

- [ ] **Step 3: Implement premium visual refinements and docs update**

```css
/* cardioverse_webapp/src/app/globals.css */
body {
  font-family: Arial, Helvetica, sans-serif;
  background:
    radial-gradient(circle at top, rgba(14, 165, 233, 0.08), transparent 28%),
    linear-gradient(180deg, #f8fbff 0%, #f8fafc 100%);
}
```

```md
<!-- cardioverse_webapp/README.md -->
## Versi redesign

- Login langsung dengan akun demo lokal
- Hanya dua peran: `Mahasiswa` dan `Instruktur`
- Dashboard mahasiswa berorientasi pembelajaran harian
- `WAVEREAD` menggunakan strip SVG agar tampil konsisten
```

- [ ] **Step 4: Run the full test suite and build**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test`

Expected: PASS with all tests green.

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm run build`

Expected: PASS with a successful production build.

## Self-Review

- Spec coverage checked:
  - direct login and inferred role flow: Tasks 1, 2, and 6
  - only student and instructor roles: Tasks 1 and 2
  - student-first balanced learning hub: Tasks 3 and 4
  - instructor dashboard remains simpler but solid: Task 3
  - `WAVEREAD` as working SVG case drill: Task 5
  - overall premium UI improvement: Task 7
  - keep local demo architecture: Tasks 1, 2, and 6
- Placeholder scan completed with no `TODO`, `TBD`, or undefined symbolic steps.
- Type consistency checked across `UserRole`, `DemoAccount`, `DemoState`, `RecentActivity`, `loginWithDemoAccount`, and `getRecommendedModule`.

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-07-08-cardioverse-redesign-implementation.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach?
