import type { ReactNode } from "react";

type AppShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function AppShell({ title, description, children }: AppShellProps) {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-6 rounded-[32px] bg-white/90 p-6 shadow-sm ring-1 ring-slate-100 backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-sky-700">
          CARDIOVERSE
        </p>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            {description}
          </p>
        ) : null}
      </header>
      {children}
    </main>
  );
}
