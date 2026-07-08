"use client";

import { useMemo, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { markOnboardingSeen, recordModuleAttempt } from "@/lib/demo-state";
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
          <p className="mt-4 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs leading-5 text-sky-900">
            Simulasi ini dirancang untuk latihan penempatan lead EKG dan umpan balik pembelajaran, bukan untuk keputusan klinis langsung.
          </p>
        </aside>

        <div className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <button
            type="button"
            className="relative flex h-[420px] w-full items-center justify-center rounded-[28px] bg-[radial-gradient(circle_at_top,_#e0f2fe,_#f8fafc_55%)]"
            onClick={() => {
              const result = validateLeadPlacement({
                leadId: currentLead,
                point: { x: 48, y: 38 }
              });
              setResultText(result.hint);
              recordModuleAttempt(
                "wavemap",
                result.correct ? 85 : 55,
                result.correct ? [] : ["lead-prekordial"],
              );
              markOnboardingSeen("wavemap");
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
