"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { wavereadCases } from "@/content/waveread";
import { getNextCase } from "@/lib/adaptive";
import { markOnboardingSeen, recordModuleAttempt } from "@/lib/demo-state";
import { CaseAnalysisForm } from "@/components/waveread/case-analysis-form";
import { CaseFeedback } from "@/components/waveread/case-feedback";
import { EcgStripSvg } from "@/components/waveread/ecg-strip-svg";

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
          <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-5 text-amber-900">
            Prototipe edukasi untuk pembelajaran interpretasi EKG. Bukan alat diagnosis klinis dan tidak menggantikan penilaian tenaga kesehatan.
          </p>
          <div className="mt-4 rounded-3xl bg-slate-900 p-6 text-slate-50">
            <p className="text-xs uppercase tracking-[0.3em] text-sky-200">ECG View</p>
            <EcgStripSvg points={currentCase.stripPoints} />
          </div>
        </article>

        <article className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="text-base font-semibold text-slate-900">Analisis Bertahap</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Tentukan apakah ritme reguler, nilai lebar QRS, lalu pilih interpretasi akhir.
          </p>
          <CaseAnalysisForm />
          <button
            type="button"
            className="mt-6 rounded-full border border-sky-200 bg-sky-50 px-5 py-3 text-sm font-semibold text-sky-900"
            onClick={() => {
              const nextCase = getNextCase(currentCase.id, ["qrs-width"]);
              setFeedback(nextCase.hints[0]);
              setCurrentCase(nextCase);
              recordModuleAttempt("waveread", 76, ["qrs-width"]);
              markOnboardingSeen("waveread");
            }}
          >
            Simulasikan jawaban salah
          </button>
          <div className="mt-4">
            <CaseFeedback text={feedback} />
          </div>
        </article>
      </section>
    </AppShell>
  );
}
