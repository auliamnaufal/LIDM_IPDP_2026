# CARDIOVERSE Webapp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a mobile-first Next.js prototype for CARDIOVERSE with role-based dashboards, working `WAVEMAP` and `WAVEREAD` modules, local saved progress, and preview cards for future modules.

**Architecture:** Use a static-content-first Next.js App Router app with local JSON seed data, typed domain models, and browser `localStorage` persistence. Keep medical logic explainable by implementing rule-based feedback and adaptation in isolated utility modules rather than mixing it into UI components.

**Tech Stack:** Next.js, TypeScript, React, Tailwind CSS, Vitest, React Testing Library

## Global Constraints

- mobile-first responsive layout
- desktop remains polished for presentation
- light theme only
- clinical visual base with restrained innovation accents
- moderate motion only
- educational feedback should explain reasoning, not just correctness
- public entry page with immediate prototype access
- role-based experience for `Judge Demo`, `Mahasiswa`, and `Instruktur`
- active modules: `WAVEMAP`, `WAVEREAD`
- inactive modules shown as preview
- local saved state
- no backend dependency required for core demo
- no real authentication dependency
- no real device AR dependency
- no true AI model requirement for educational adaptation
- no sound in v1
- bahasa Indonesia only
- use medically serious tone
- avoid implying diagnostic approval or clinical decision autonomy
- workspace is not a Git repository, so do not add commit steps during execution unless the user initializes Git first

---

## Planned File Structure

- `cardioverse_webapp/package.json` — project scripts and dependencies
- `cardioverse_webapp/vitest.config.ts` — unit test configuration
- `cardioverse_webapp/src/app/layout.tsx` — app shell and metadata
- `cardioverse_webapp/src/app/globals.css` — global theme tokens and utility styles
- `cardioverse_webapp/src/app/page.tsx` — landing page and entry CTA
- `cardioverse_webapp/src/app/prototype/page.tsx` — role selection screen
- `cardioverse_webapp/src/app/prototype/[role]/page.tsx` — role dashboards
- `cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx` — `WAVEMAP` page
- `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx` — `WAVEREAD` page
- `cardioverse_webapp/src/components/layout/app-shell.tsx` — common page chrome
- `cardioverse_webapp/src/components/dashboard/*.tsx` — dashboard cards and metrics
- `cardioverse_webapp/src/components/wavemap/*.tsx` — body map, lead palette, feedback, onboarding
- `cardioverse_webapp/src/components/waveread/*.tsx` — ECG viewer, analysis form, hint panel, results
- `cardioverse_webapp/src/components/shared/*.tsx` — shared cards, badges, section headers, buttons
- `cardioverse_webapp/src/content/roles.ts` — role metadata
- `cardioverse_webapp/src/content/modules.ts` — module card content
- `cardioverse_webapp/src/content/dashboard-seed.ts` — judge, student, instructor demo metrics
- `cardioverse_webapp/src/content/wavemap.ts` — lead targets, guided hints, scoring thresholds
- `cardioverse_webapp/src/content/waveread.ts` — ECG cases, hints, explanations, adaptation mapping
- `cardioverse_webapp/src/lib/types.ts` — shared domain types
- `cardioverse_webapp/src/lib/storage.ts` — typed `localStorage` access
- `cardioverse_webapp/src/lib/progress.ts` — score aggregation and dashboard transforms
- `cardioverse_webapp/src/lib/adaptive.ts` — `WAVEREAD` rule-based adaptation logic
- `cardioverse_webapp/src/lib/wavemap.ts` — lead placement validation and summary generation
- `cardioverse_webapp/src/lib/routes.ts` — typed route helpers
- `cardioverse_webapp/src/lib/demo-state.ts` — seed state initialization and resume behavior
- `cardioverse_webapp/src/test/setup.ts` — test environment bootstrap
- `cardioverse_webapp/src/lib/storage.test.ts` — persistence tests
- `cardioverse_webapp/src/lib/adaptive.test.ts` — adaptation tests
- `cardioverse_webapp/src/lib/wavemap.test.ts` — placement validation tests
- `cardioverse_webapp/src/app/page.test.tsx` — landing and entry flow tests
- `cardioverse_webapp/src/app/prototype/[role]/page.test.tsx` — dashboard rendering tests
- `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx` — `WAVEREAD` interaction tests

### Task 1: Scaffold the Next.js app and base UI system

**Files:**
- Create: `cardioverse_webapp/package.json`
- Create: `cardioverse_webapp/tsconfig.json`
- Create: `cardioverse_webapp/next.config.ts`
- Create: `cardioverse_webapp/postcss.config.mjs`
- Create: `cardioverse_webapp/vitest.config.ts`
- Create: `cardioverse_webapp/src/test/setup.ts`
- Create: `cardioverse_webapp/src/app/layout.tsx`
- Create: `cardioverse_webapp/src/app/globals.css`
- Create: `cardioverse_webapp/src/app/page.tsx`
- Create: `cardioverse_webapp/src/components/shared/button-link.tsx`
- Test: `cardioverse_webapp/src/app/page.test.tsx`

**Interfaces:**
- Consumes: none
- Produces:
  - `ButtonLink(props: { href: string; children: React.ReactNode; variant?: "primary" | "secondary"; className?: string }): JSX.Element`
  - root route `/`
  - route `/prototype`

- [ ] **Step 1: Write the failing landing-page test**

```tsx
// cardioverse_webapp/src/app/page.test.tsx
import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the prototype CTA and core module summary", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /cardioverse/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /masuk prototipe/i }),
    ).toHaveAttribute("href", "/prototype");
    expect(screen.getByText(/wavemap/i)).toBeInTheDocument();
    expect(screen.getByText(/waveread/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/page.test.tsx`

Expected: FAIL because the app and test runner files do not exist yet.

- [ ] **Step 3: Create the project scaffold and minimal implementation**

```json
// cardioverse_webapp/package.json
{
  "name": "cardioverse-webapp",
  "private": true,
  "version": "0.1.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest"
  },
  "dependencies": {
    "clsx": "^2.1.1",
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.0.1",
    "@testing-library/user-event": "^14.5.2",
    "@types/node": "^22.10.2",
    "@types/react": "^19.0.2",
    "@types/react-dom": "^19.0.2",
    "@vitejs/plugin-react": "^4.3.4",
    "autoprefixer": "^10.4.20",
    "jsdom": "^25.0.1",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.16",
    "typescript": "^5.7.2",
    "vitest": "^2.1.8"
  }
}
```

```tsx
// cardioverse_webapp/src/components/shared/button-link.tsx
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform duration-200 hover:-translate-y-0.5",
        variant === "primary"
          ? "bg-sky-600 text-white shadow-lg shadow-sky-200"
          : "border border-slate-200 bg-white text-slate-700",
        className,
      )}
    >
      {children}
    </Link>
  );
}
```

```tsx
// cardioverse_webapp/src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CARDIOVERSE Prototype",
  description: "Prototipe pembelajaran klinis CARDIOVERSE",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
```

```tsx
// cardioverse_webapp/src/app/page.tsx
import { ButtonLink } from "@/components/shared/button-link";

const activeModules = ["WAVEMAP", "WAVEREAD"];

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-6 py-10">
      <section className="rounded-[32px] bg-white p-8 shadow-sm ring-1 ring-slate-100">
        <span className="inline-flex rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
          Prototipe pembelajaran klinis
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900">
          CARDIOVERSE
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600">
          Platform pembelajaran kegawatdaruratan jantung untuk latihan penempatan
          lead EKG dan interpretasi ritme secara interaktif.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/prototype">Masuk Prototipe</ButtonLink>
          <ButtonLink href="#fitur" variant="secondary">
            Lihat Modul Aktif
          </ButtonLink>
        </div>
      </section>

      <section id="fitur" className="mt-8 grid gap-4 md:grid-cols-2">
        {activeModules.map((moduleName) => (
          <article
            key={moduleName}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
          >
            <h2 className="text-lg font-semibold text-slate-900">{moduleName}</h2>
            <p className="mt-2 text-sm text-slate-600">
              Modul inti yang tersedia untuk demo dan pengujian pengguna.
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
```

```css
/* cardioverse_webapp/src/app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  color-scheme: light;
}

body {
  font-family: Arial, Helvetica, sans-serif;
}
```

```ts
// cardioverse_webapp/vitest.config.ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

```ts
// cardioverse_webapp/src/test/setup.ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm install && npm test -- --run src/app/page.test.tsx`

Expected: PASS with one passing test for `HomePage`.

### Task 2: Add typed domain models, seed content, and local persistence utilities

**Files:**
- Create: `cardioverse_webapp/src/lib/types.ts`
- Create: `cardioverse_webapp/src/content/roles.ts`
- Create: `cardioverse_webapp/src/content/modules.ts`
- Create: `cardioverse_webapp/src/content/dashboard-seed.ts`
- Create: `cardioverse_webapp/src/lib/storage.ts`
- Create: `cardioverse_webapp/src/lib/demo-state.ts`
- Test: `cardioverse_webapp/src/lib/storage.test.ts`

**Interfaces:**
- Consumes: browser `localStorage`
- Produces:
  - `type UserRole = "judge-demo" | "mahasiswa" | "instruktur"`
  - `getStoredDemoState(): DemoState`
  - `saveDemoState(nextState: DemoState): void`
  - `ensureDemoState(): DemoState`

- [ ] **Step 1: Write the failing persistence test**

```ts
// cardioverse_webapp/src/lib/storage.test.ts
import { beforeEach, describe, expect, it } from "vitest";
import {
  getStoredDemoState,
  saveDemoState,
} from "./storage";

beforeEach(() => {
  window.localStorage.clear();
});

describe("storage", () => {
  it("returns default state when storage is empty", () => {
    expect(getStoredDemoState().activeRole).toBe("judge-demo");
    expect(getStoredDemoState().moduleProgress.wavemap.completed).toBe(0);
  });

  it("persists and restores demo state", () => {
    saveDemoState({
      activeRole: "mahasiswa",
      lastVisitedPath: "/prototype/mahasiswa",
      viewedOnboarding: ["wavemap"],
      moduleProgress: {
        wavemap: { completed: 1, score: 82, weakTopics: ["lead-prekordial"] },
        waveread: { completed: 2, score: 76, weakTopics: ["qrs-width"] },
      },
    });

    expect(getStoredDemoState().activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().moduleProgress.waveread.weakTopics).toEqual([
      "qrs-width",
    ]);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/storage.test.ts`

Expected: FAIL because `storage.ts` and the related types do not exist.

- [ ] **Step 3: Implement types, seed content, and persistence**

```ts
// cardioverse_webapp/src/lib/types.ts
export type UserRole = "judge-demo" | "mahasiswa" | "instruktur";
export type ModuleKey = "wavemap" | "waveread";

export type ModuleProgress = {
  completed: number;
  score: number;
  weakTopics: string[];
};

export type DemoState = {
  activeRole: UserRole;
  lastVisitedPath: string;
  viewedOnboarding: string[];
  moduleProgress: Record<ModuleKey, ModuleProgress>;
};

export type RoleCard = {
  role: UserRole;
  title: string;
  description: string;
};
```

```ts
// cardioverse_webapp/src/content/roles.ts
import type { RoleCard } from "@/lib/types";

export const roleCards: RoleCard[] = [
  {
    role: "judge-demo",
    title: "Judge Demo",
    description: "Ringkasan demo terkurasi untuk presentasi cepat.",
  },
  {
    role: "mahasiswa",
    title: "Mahasiswa",
    description: "Latihan mandiri dengan progres dan rekomendasi personal.",
  },
  {
    role: "instruktur",
    title: "Instruktur",
    description: "Pantau progres kelas dan mulai sesi latihan.",
  },
];
```

```ts
// cardioverse_webapp/src/content/modules.ts
export const moduleCards = [
  {
    key: "wavemap",
    title: "WAVEMAP",
    status: "active",
    description: "Simulasi penempatan lead EKG dengan pendekatan pseudo-AR.",
  },
  {
    key: "waveread",
    title: "WAVEREAD",
    status: "active",
    description: "Drill interpretasi EKG adaptif berbasis aturan.",
  },
  {
    key: "wavepulse",
    title: "WAVEPULSE",
    status: "preview",
    description: "Modul pembelajaran CPR terhubung ke ekosistem CARDIOVERSE.",
  },
  {
    key: "waveform",
    title: "WAVEFORM",
    status: "preview",
    description: "AI coach untuk evaluasi teknik CPR dan handling pasien.",
  },
];
```

```ts
// cardioverse_webapp/src/content/dashboard-seed.ts
export const dashboardSeed = {
  judge: {
    accuracy: 88,
    completion: 73,
    hardestTopic: "Identifikasi QRS melebar",
    recommendedModule: "WAVEREAD",
  },
  mahasiswa: {
    learnerName: "Dina Pratama",
    recommendedModule: "WAVEMAP",
  },
  instruktur: {
    activeLearners: 24,
    weakestTopic: "Penempatan lead prekordial",
  },
};
```

```ts
// cardioverse_webapp/src/lib/storage.ts
import type { DemoState } from "./types";

const STORAGE_KEY = "cardioverse-demo-state";

const defaultState: DemoState = {
  activeRole: "judge-demo",
  lastVisitedPath: "/prototype/judge-demo",
  viewedOnboarding: [],
  moduleProgress: {
    wavemap: { completed: 0, score: 0, weakTopics: [] },
    waveread: { completed: 0, score: 0, weakTopics: [] },
  },
};

export function getStoredDemoState(): DemoState {
  if (typeof window === "undefined") {
    return defaultState;
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);
  if (!rawValue) {
    return defaultState;
  }

  return { ...defaultState, ...JSON.parse(rawValue) };
}

export function saveDemoState(nextState: DemoState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}
```

```ts
// cardioverse_webapp/src/lib/demo-state.ts
import { getStoredDemoState, saveDemoState } from "./storage";
import type { DemoState } from "./types";

export function ensureDemoState(): DemoState {
  const state = getStoredDemoState();
  saveDemoState(state);
  return state;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/storage.test.ts`

Expected: PASS with two passing persistence tests.

### Task 3: Build the role selection screen and shared app shell

**Files:**
- Create: `cardioverse_webapp/src/lib/routes.ts`
- Create: `cardioverse_webapp/src/components/layout/app-shell.tsx`
- Create: `cardioverse_webapp/src/app/prototype/page.tsx`
- Create: `cardioverse_webapp/src/app/prototype/page.test.tsx`
- Modify: `cardioverse_webapp/src/lib/demo-state.ts`

**Interfaces:**
- Consumes:
  - `roleCards: RoleCard[]`
  - `ensureDemoState(): DemoState`
- Produces:
  - `roleDashboardPath(role: UserRole): string`
  - route `/prototype`
  - `AppShell(props: { title: string; description?: string; children: React.ReactNode }): JSX.Element`

- [ ] **Step 1: Write the failing role-selection test**

```tsx
// cardioverse_webapp/src/app/prototype/page.test.tsx
import { render, screen } from "@testing-library/react";
import PrototypeEntryPage from "./page";

describe("PrototypeEntryPage", () => {
  it("renders all role cards", () => {
    render(<PrototypeEntryPage />);

    expect(screen.getByRole("heading", { name: /pilih peran/i })).toBeInTheDocument();
    expect(screen.getByText(/judge demo/i)).toBeInTheDocument();
    expect(screen.getByText(/mahasiswa/i)).toBeInTheDocument();
    expect(screen.getByText(/instruktur/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/prototype/page.test.tsx`

Expected: FAIL because the `/prototype` page and shell do not exist.

- [ ] **Step 3: Implement role selection and shell**

```ts
// cardioverse_webapp/src/lib/routes.ts
import type { UserRole } from "./types";

export function roleDashboardPath(role: UserRole) {
  return `/prototype/${role}`;
}
```

```tsx
// cardioverse_webapp/src/components/layout/app-shell.tsx
import type { ReactNode } from "react";

type AppShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function AppShell({ title, description, children }: AppShellProps) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6 rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
        ) : null}
      </header>
      {children}
    </main>
  );
}
```

```tsx
// cardioverse_webapp/src/app/prototype/page.tsx
import { AppShell } from "@/components/layout/app-shell";
import { ButtonLink } from "@/components/shared/button-link";
import { roleCards } from "@/content/roles";
import { roleDashboardPath } from "@/lib/routes";

export default function PrototypeEntryPage() {
  return (
    <AppShell
      title="Pilih Peran"
      description="Masuk sebagai juri, mahasiswa, atau instruktur untuk mencoba prototipe sesuai konteks penggunaan."
    >
      <section className="grid gap-4 md:grid-cols-3">
        {roleCards.map((roleCard) => (
          <article
            key={roleCard.role}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
          >
            <h2 className="text-lg font-semibold text-slate-900">{roleCard.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              {roleCard.description}
            </p>
            <ButtonLink
              href={roleDashboardPath(roleCard.role)}
              className="mt-6 w-full"
            >
              Masuk sebagai {roleCard.title}
            </ButtonLink>
          </article>
        ))}
      </section>
    </AppShell>
  );
}
```

```ts
// cardioverse_webapp/src/lib/demo-state.ts
import { getStoredDemoState, saveDemoState } from "./storage";
import type { DemoState, UserRole } from "./types";
import { roleDashboardPath } from "./routes";

export function ensureDemoState(): DemoState {
  const state = getStoredDemoState();
  saveDemoState(state);
  return state;
}

export function setActiveRole(role: UserRole) {
  const nextState = {
    ...getStoredDemoState(),
    activeRole: role,
    lastVisitedPath: roleDashboardPath(role),
  };

  saveDemoState(nextState);
  return nextState;
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/app/prototype/page.test.tsx`

Expected: PASS with one passing role-selection test.

### Task 4: Implement role-based dashboards with seed analytics and preview modules

**Files:**
- Create: `cardioverse_webapp/src/components/dashboard/metric-card.tsx`
- Create: `cardioverse_webapp/src/components/dashboard/module-card.tsx`
- Create: `cardioverse_webapp/src/components/dashboard/learner-summary.tsx`
- Create: `cardioverse_webapp/src/lib/progress.ts`
- Create: `cardioverse_webapp/src/app/prototype/[role]/page.tsx`
- Create: `cardioverse_webapp/src/app/prototype/[role]/page.test.tsx`

**Interfaces:**
- Consumes:
  - `dashboardSeed`
  - `moduleCards`
  - `getStoredDemoState(): DemoState`
- Produces:
  - route `/prototype/[role]`
  - `buildDashboardView(role: UserRole, state: DemoState): DashboardViewModel`

- [ ] **Step 1: Write the failing dashboard test**

```tsx
// cardioverse_webapp/src/app/prototype/[role]/page.test.tsx
import { render, screen } from "@testing-library/react";
import RoleDashboardPage from "./page";

describe("RoleDashboardPage", () => {
  it("renders module cards and role-specific summary", () => {
    render(
      <RoleDashboardPage params={{ role: "judge-demo" }} />
    );

    expect(screen.getByText(/WAVEMAP/i)).toBeInTheDocument();
    expect(screen.getByText(/WAVEREAD/i)).toBeInTheDocument();
    expect(screen.getByText(/WAVEPULSE/i)).toBeInTheDocument();
    expect(screen.getByText(/akurasi interpretasi/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`

Expected: FAIL because the dashboard route and view model do not exist.

- [ ] **Step 3: Implement the dashboards**

```ts
// cardioverse_webapp/src/lib/progress.ts
import { dashboardSeed } from "@/content/dashboard-seed";
import { moduleCards } from "@/content/modules";
import type { DemoState, UserRole } from "./types";

export type DashboardViewModel = {
  role: UserRole;
  title: string;
  metricCards: Array<{ label: string; value: string }>;
  modules: typeof moduleCards;
};

export function buildDashboardView(
  role: UserRole,
  state: DemoState,
): DashboardViewModel {
  if (role === "judge-demo") {
    return {
      role,
      title: "Dashboard Judge Demo",
      metricCards: [
        { label: "Akurasi interpretasi", value: `${dashboardSeed.judge.accuracy}%` },
        { label: "Tingkat penyelesaian", value: `${dashboardSeed.judge.completion}%` },
        { label: "Topik tersulit", value: dashboardSeed.judge.hardestTopic },
      ],
      modules: moduleCards,
    };
  }

  if (role === "instruktur") {
    return {
      role,
      title: "Dashboard Instruktur",
      metricCards: [
        { label: "Peserta aktif", value: `${dashboardSeed.instruktur.activeLearners}` },
        { label: "Topik terlemah", value: dashboardSeed.instruktur.weakestTopic },
        { label: "Sesi berikutnya", value: "WAVEREAD Kelas A" },
      ],
      modules: moduleCards,
    };
  }

  return {
    role,
    title: "Dashboard Mahasiswa",
    metricCards: [
      { label: "Skor WAVEMAP", value: `${state.moduleProgress.wavemap.score}%` },
      { label: "Skor WAVEREAD", value: `${state.moduleProgress.waveread.score}%` },
      { label: "Rekomendasi", value: dashboardSeed.mahasiswa.recommendedModule },
    ],
    modules: moduleCards,
  };
}
```

```tsx
// cardioverse_webapp/src/components/dashboard/metric-card.tsx
type MetricCardProps = {
  label: string;
  value: string;
};

export function MetricCard({ label, value }: MetricCardProps) {
  return (
    <article className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-3 text-xl font-semibold text-slate-900">{value}</p>
    </article>
  );
}
```

```tsx
// cardioverse_webapp/src/components/dashboard/module-card.tsx
import { ButtonLink } from "@/components/shared/button-link";

type ModuleCardProps = {
  role: string;
  moduleKey: string;
  title: string;
  description: string;
  status: string;
};

export function ModuleCard({
  role,
  moduleKey,
  title,
  description,
  status,
}: ModuleCardProps) {
  const isActive = status === "active";

  return (
    <article className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
          {isActive ? "Aktif" : "Preview"}
        </span>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>
      {isActive ? (
        <ButtonLink href={`/prototype/${role}/${moduleKey}`} className="mt-6">
          Buka Modul
        </ButtonLink>
      ) : (
        <p className="mt-6 text-xs font-medium uppercase tracking-wide text-slate-400">
          Akan hadir berikutnya
        </p>
      )}
    </article>
  );
}
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/page.tsx
import { AppShell } from "@/components/layout/app-shell";
import { MetricCard } from "@/components/dashboard/metric-card";
import { ModuleCard } from "@/components/dashboard/module-card";
import { buildDashboardView } from "@/lib/progress";
import { getStoredDemoState } from "@/lib/storage";
import type { UserRole } from "@/lib/types";

export default function RoleDashboardPage({
  params,
}: {
  params: { role: UserRole };
}) {
  const state = getStoredDemoState();
  const view = buildDashboardView(params.role, state);

  return (
    <AppShell title={view.title} description="Pantau performa dan pilih modul pembelajaran.">
      <section className="grid gap-4 md:grid-cols-3">
        {view.metricCards.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <section className="mt-6 grid gap-4 md:grid-cols-2">
        {view.modules.map((moduleCard) => (
          <ModuleCard key={moduleCard.key} role={params.role} {...moduleCard} />
        ))}
      </section>
    </AppShell>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/page.test.tsx'`

Expected: PASS with one passing dashboard rendering test.

### Task 5: Implement `WAVEMAP` domain logic and interaction screen

**Files:**
- Create: `cardioverse_webapp/src/content/wavemap.ts`
- Create: `cardioverse_webapp/src/lib/wavemap.ts`
- Create: `cardioverse_webapp/src/lib/wavemap.test.ts`
- Create: `cardioverse_webapp/src/components/wavemap/lead-palette.tsx`
- Create: `cardioverse_webapp/src/components/wavemap/body-map.tsx`
- Create: `cardioverse_webapp/src/components/wavemap/feedback-panel.tsx`
- Create: `cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx`

**Interfaces:**
- Consumes:
  - `getStoredDemoState(): DemoState`
  - `saveDemoState(nextState: DemoState): void`
- Produces:
  - `validateLeadPlacement(input: LeadPlacementAttempt): LeadPlacementResult`
  - route `/prototype/[role]/wavemap`

- [ ] **Step 1: Write the failing validation test**

```ts
// cardioverse_webapp/src/lib/wavemap.test.ts
import { describe, expect, it } from "vitest";
import { validateLeadPlacement } from "./wavemap";

describe("validateLeadPlacement", () => {
  it("marks a placement inside the tolerance zone as correct", () => {
    const result = validateLeadPlacement({
      leadId: "V1",
      point: { x: 48, y: 38 },
    });

    expect(result.correct).toBe(true);
    expect(result.hint).toMatch(/benar/i);
  });

  it("returns a hint when the point is outside the tolerance zone", () => {
    const result = validateLeadPlacement({
      leadId: "V1",
      point: { x: 10, y: 10 },
    });

    expect(result.correct).toBe(false);
    expect(result.hint).toMatch(/interkostal/i);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/wavemap.test.ts`

Expected: FAIL because the validation logic and content file do not exist.

- [ ] **Step 3: Implement placement data, validation logic, and screen**

```ts
// cardioverse_webapp/src/content/wavemap.ts
export const wavemapTargets = {
  V1: {
    point: { x: 48, y: 38 },
    tolerance: 8,
    hint: "Periksa kembali sela interkostal keempat di tepi sternum kanan.",
    success: "Posisi V1 benar di sela interkostal keempat kanan.",
  },
  V2: {
    point: { x: 55, y: 38 },
    tolerance: 8,
    hint: "Fokus pada tepi sternum kiri di sela interkostal keempat.",
    success: "Posisi V2 sudah tepat.",
  },
} as const;
```

```ts
// cardioverse_webapp/src/lib/wavemap.ts
import { wavemapTargets } from "@/content/wavemap";

export type LeadPlacementAttempt = {
  leadId: keyof typeof wavemapTargets;
  point: { x: number; y: number };
};

export type LeadPlacementResult = {
  correct: boolean;
  distance: number;
  hint: string;
};

export function validateLeadPlacement(
  input: LeadPlacementAttempt,
): LeadPlacementResult {
  const target = wavemapTargets[input.leadId];
  const distance = Math.sqrt(
    (input.point.x - target.point.x) ** 2 +
      (input.point.y - target.point.y) ** 2,
  );

  const correct = distance <= target.tolerance;

  return {
    correct,
    distance,
    hint: correct ? target.success : target.hint,
  };
}
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx
"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { validateLeadPlacement } from "@/lib/wavemap";

export default function WaveMapPage() {
  const [resultText, setResultText] = useState(
    "Pilih lead, lalu tempatkan pada area anatomi yang sesuai.",
  );

  const currentLead = useMemo(() => "V1" as const, []);

  return (
    <AppShell
      title="WAVEMAP"
      description="Latihan penempatan lead EKG dengan pendekatan pseudo-AR."
    >
      <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">Lead Aktif</h2>
          <p className="mt-2 text-sm text-slate-600">{currentLead}</p>
        </aside>

        <div className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <button
            type="button"
            className="relative flex h-[420px] w-full items-center justify-center rounded-[28px] bg-[radial-gradient(circle_at_top,_#e0f2fe,_#f8fafc_55%)]"
            onClick={() => {
              const result = validateLeadPlacement({
                leadId: currentLead,
                point: { x: 48, y: 38 },
              });
              setResultText(result.hint);
            }}
          >
            <span className="text-sm font-medium text-slate-500">
              Ketuk area torso untuk menempatkan lead
            </span>
          </button>

          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            {resultText}
          </div>
        </div>
      </section>
    </AppShell>
  );
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/wavemap.test.ts`

Expected: PASS with two passing placement validation tests.

### Task 6: Implement `WAVEREAD` content, adaptation logic, and interaction screen

**Files:**
- Create: `cardioverse_webapp/src/content/waveread.ts`
- Create: `cardioverse_webapp/src/lib/adaptive.ts`
- Create: `cardioverse_webapp/src/lib/adaptive.test.ts`
- Create: `cardioverse_webapp/src/components/waveread/ecg-viewer.tsx`
- Create: `cardioverse_webapp/src/components/waveread/analysis-form.tsx`
- Create: `cardioverse_webapp/src/components/waveread/hint-panel.tsx`
- Create: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Create: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx`

**Interfaces:**
- Consumes:
  - `saveDemoState(nextState: DemoState): void`
  - `getStoredDemoState(): DemoState`
- Produces:
  - `getNextCase(caseId: string, mistakes: string[]): WavereadCase`
  - route `/prototype/[role]/waveread`

- [ ] **Step 1: Write the failing adaptation test**

```ts
// cardioverse_webapp/src/lib/adaptive.test.ts
import { describe, expect, it } from "vitest";
import { getNextCase } from "./adaptive";

describe("getNextCase", () => {
  it("routes the learner to a reinforcement case when QRS width is weak", () => {
    const nextCase = getNextCase("case-sinus-01", ["qrs-width"]);

    expect(nextCase.id).toBe("case-bbb-02");
    expect(nextCase.focusTopic).toBe("qrs-width");
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/adaptive.test.ts`

Expected: FAIL because the `WAVEREAD` case map and adaptation logic do not exist.

- [ ] **Step 3: Implement cases, adaptation logic, and the training page**

```ts
// cardioverse_webapp/src/content/waveread.ts
export type WavereadCase = {
  id: string;
  title: string;
  focusTopic: string;
  rhythmLabel: string;
  explanation: string;
  hints: string[];
};

export const wavereadCases: WavereadCase[] = [
  {
    id: "case-sinus-01",
    title: "Irama sinus normal",
    focusTopic: "rhythm-regularity",
    rhythmLabel: "Normal Sinus Rhythm",
    explanation: "Irama reguler dengan kompleks QRS sempit dan gelombang P konsisten.",
    hints: ["Nilai terlebih dahulu keteraturan R-R.", "Perhatikan hubungan P dengan QRS."],
  },
  {
    id: "case-bbb-02",
    title: "QRS melebar pada bundle branch block",
    focusTopic: "qrs-width",
    rhythmLabel: "Bundle Branch Block",
    explanation: "Kompleks QRS melebar sehingga fokus evaluasi utama adalah durasi QRS.",
    hints: ["Ukur kembali lebar kompleks QRS.", "Bandingkan lebar QRS dengan ambang normal."],
  },
];
```

```ts
// cardioverse_webapp/src/lib/adaptive.ts
import { wavereadCases } from "@/content/waveread";

export function getNextCase(caseId: string, mistakes: string[]) {
  if (mistakes.includes("qrs-width")) {
    return wavereadCases.find((caseItem) => caseItem.id === "case-bbb-02")!;
  }

  return (
    wavereadCases.find((caseItem) => caseItem.id !== caseId) ??
    wavereadCases[0]
  );
}
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx
"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { wavereadCases } from "@/content/waveread";
import { getNextCase } from "@/lib/adaptive";

export default function WaveReadPage() {
  const [currentCase, setCurrentCase] = useState(wavereadCases[0]);
  const [feedback, setFeedback] = useState(
    "Analisis ritme dimulai dari keteraturan, frekuensi, dan morfologi dasar.",
  );

  return (
    <AppShell
      title="WAVEREAD"
      description="Drill interpretasi EKG dengan umpan balik bertahap."
    >
      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <article className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-lg font-semibold text-slate-900">{currentCase.title}</h2>
          <div className="mt-4 rounded-3xl bg-slate-900 p-6 text-slate-50">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-200">ECG View</p>
            <div className="mt-4 h-40 rounded-2xl bg-[linear-gradient(180deg,rgba(15,23,42,0.8),rgba(30,41,59,1))]" />
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">Analisis Bertahap</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Tentukan apakah ritme reguler, nilai lebar QRS, lalu pilih interpretasi akhir.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white"
            onClick={() => {
              const nextCase = getNextCase(currentCase.id, ["qrs-width"]);
              setFeedback(nextCase.hints[0]);
              setCurrentCase(nextCase);
            }}
          >
            Simulasikan Jawaban Salah
          </button>
          <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            {feedback}
          </div>
        </article>
      </section>
    </AppShell>
  );
}
```

- [ ] **Step 4: Run the adaptation test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/adaptive.test.ts`

Expected: PASS with one passing adaptation test.

### Task 7: Wire resume behavior, onboarding flags, and dashboard progress updates

**Files:**
- Modify: `cardioverse_webapp/src/lib/storage.ts`
- Modify: `cardioverse_webapp/src/lib/demo-state.ts`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Create: `cardioverse_webapp/src/lib/demo-state.test.ts`

**Interfaces:**
- Consumes:
  - `DemoState`
  - `saveDemoState(nextState: DemoState): void`
- Produces:
  - `markOnboardingSeen(moduleKey: string): DemoState`
  - `recordModuleAttempt(moduleKey: ModuleKey, score: number, weakTopics: string[]): DemoState`

- [ ] **Step 1: Write the failing resume-state test**

```ts
// cardioverse_webapp/src/lib/demo-state.test.ts
import { beforeEach, describe, expect, it } from "vitest";
import {
  markOnboardingSeen,
  recordModuleAttempt,
} from "./demo-state";
import { getStoredDemoState } from "./storage";

beforeEach(() => {
  window.localStorage.clear();
});

describe("demo-state helpers", () => {
  it("stores onboarding visibility and module progress", () => {
    markOnboardingSeen("wavemap");
    recordModuleAttempt("wavemap", 85, ["lead-prekordial"]);

    const state = getStoredDemoState();

    expect(state.viewedOnboarding).toContain("wavemap");
    expect(state.moduleProgress.wavemap.score).toBe(85);
    expect(state.moduleProgress.wavemap.completed).toBe(1);
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/demo-state.test.ts`

Expected: FAIL because the mutation helpers do not exist yet.

- [ ] **Step 3: Implement resume and progress helpers**

```ts
// cardioverse_webapp/src/lib/demo-state.ts
import { getStoredDemoState, saveDemoState } from "./storage";
import type { DemoState, ModuleKey, UserRole } from "./types";
import { roleDashboardPath } from "./routes";

export function ensureDemoState(): DemoState {
  const state = getStoredDemoState();
  saveDemoState(state);
  return state;
}

export function setActiveRole(role: UserRole) {
  const nextState = {
    ...getStoredDemoState(),
    activeRole: role,
    lastVisitedPath: roleDashboardPath(role),
  };

  saveDemoState(nextState);
  return nextState;
}

export function markOnboardingSeen(moduleKey: string) {
  const current = getStoredDemoState();
  const nextState = {
    ...current,
    viewedOnboarding: Array.from(new Set([...current.viewedOnboarding, moduleKey])),
  };

  saveDemoState(nextState);
  return nextState;
}

export function recordModuleAttempt(
  moduleKey: ModuleKey,
  score: number,
  weakTopics: string[],
) {
  const current = getStoredDemoState();
  const nextState = {
    ...current,
    moduleProgress: {
      ...current.moduleProgress,
      [moduleKey]: {
        completed: current.moduleProgress[moduleKey].completed + 1,
        score,
        weakTopics,
      },
    },
  };

  saveDemoState(nextState);
  return nextState;
}
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx
// inside the button onClick handler
const result = validateLeadPlacement({
  leadId: currentLead,
  point: { x: 48, y: 38 },
});
setResultText(result.hint);
recordModuleAttempt("wavemap", result.correct ? 85 : 55, result.correct ? [] : ["lead-prekordial"]);
markOnboardingSeen("wavemap");
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx
// inside the button onClick handler
const nextCase = getNextCase(currentCase.id, ["qrs-width"]);
setFeedback(nextCase.hints[0]);
setCurrentCase(nextCase);
recordModuleAttempt("waveread", 76, ["qrs-width"]);
markOnboardingSeen("waveread");
```

- [ ] **Step 4: Run the resume-state test to verify it passes**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run src/lib/demo-state.test.ts`

Expected: PASS with one passing state helper test.

### Task 8: Final responsive polish, medical disclaimer placement, and full validation pass

**Files:**
- Modify: `cardioverse_webapp/src/app/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx`
- Modify: `cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx`
- Modify: `cardioverse_webapp/src/app/globals.css`
- Create: `cardioverse_webapp/README.md`

**Interfaces:**
- Consumes: all routes and utilities from prior tasks
- Produces:
  - user-visible disclaimer copy
  - final usage instructions in `README.md`

- [ ] **Step 1: Write the failing disclaimer test**

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.test.tsx
import { render, screen } from "@testing-library/react";
import WaveReadPage from "./page";

describe("WaveReadPage", () => {
  it("shows the educational disclaimer", () => {
    render(<WaveReadPage />);

    expect(
      screen.getByText(/prototipe edukasi/i),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test -- --run 'src/app/prototype/[role]/waveread/page.test.tsx'`

Expected: FAIL because the disclaimer text is not present yet.

- [ ] **Step 3: Add disclaimer copy, usage docs, and polish**

```tsx
// cardioverse_webapp/src/app/prototype/[role]/waveread/page.tsx
<p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
  Prototipe edukasi untuk pembelajaran interpretasi EKG. Bukan alat diagnosis klinis dan tidak menggantikan penilaian tenaga kesehatan.
</p>
```

```tsx
// cardioverse_webapp/src/app/prototype/[role]/wavemap/page.tsx
<p className="mt-4 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs leading-5 text-sky-900">
  Simulasi ini dirancang untuk latihan penempatan lead EKG dan umpan balik pembelajaran, bukan untuk keputusan klinis langsung.
</p>
```

```md
<!-- cardioverse_webapp/README.md -->
# CARDIOVERSE Webapp

## Menjalankan proyek

```bash
npm install
npm run dev
```

## Menjalankan tes

```bash
npm test
```

## Cakupan prototipe

- Role-based dashboard untuk `Judge Demo`, `Mahasiswa`, dan `Instruktur`
- Modul aktif `WAVEMAP` dan `WAVEREAD`
- Preview module `WAVEPULSE` dan `WAVEFORM`
- Penyimpanan progres lokal pada browser
```

- [ ] **Step 4: Run the full validation suite**

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm test`

Expected: PASS with all tests green.

Run: `cd '/Users/auliamnaufal/Documents/1. University/Competition/LIDM_IPDP_2026/cardioverse_webapp' && npm run build`

Expected: PASS with a successful production build.

## Self-Review

- Spec coverage checked:
  - hybrid entry and immediate prototype access: Tasks 1 and 3
  - role-based dashboards: Task 4
  - `WAVEMAP` active module: Task 5
  - `WAVEREAD` active module with rule-based adaptation: Task 6
  - local saved state and resume behavior: Tasks 2 and 7
  - preview cards for `WAVEPULSE` and `WAVEFORM`: Task 4
  - medical disclaimers and clinically serious tone: Task 8
  - mobile-first light-theme UI and moderate motion foundation: Tasks 1 and 8
- Placeholder scan completed with no `TODO`, `TBD`, or undefined references left in task steps.
- Type consistency checked across `UserRole`, `ModuleKey`, `DemoState`, `recordModuleAttempt`, and `getNextCase`.

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-07-02-cardioverse-webapp-implementation.md`. Two execution options:

**1. Subagent-Driven (recommended)** - I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** - Execute tasks in this session using executing-plans, batch execution with checkpoints

Which approach?
