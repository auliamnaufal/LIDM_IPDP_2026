"use client";

import { useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { SegmentedControl } from "@/components/mobile/ui";
import { waveformScenarios, type WaveformFeedbackEvent } from "@/content/mobile-demo";

type Technique = "rjp" | "lifting";
type Output = "text" | "audio";
type SessionState = "setup" | "running" | "paused";

const severityStyles = {
  good: "border-emerald-300/35 bg-emerald-400/10 text-emerald-50",
  warning: "border-amber-300/35 bg-amber-300/10 text-amber-50",
  critical: "border-rose-300/35 bg-rose-300/10 text-rose-50"
} satisfies Record<WaveformFeedbackEvent["severity"], string>;

const severityLabels = {
  good: "Sesuai",
  warning: "Perlu koreksi",
  critical: "Prioritas"
} satisfies Record<WaveformFeedbackEvent["severity"], string>;

export default function WaveFormPage() {
  const [technique, setTechnique] = useState<Technique>("rjp");
  const [output, setOutput] = useState<Output>("text");
  const [sessionState, setSessionState] = useState<SessionState>("setup");

  const scenario = waveformScenarios[technique];
  const feedbackEvents = scenario.events.map((event) => ({ ...event, channel: output }));
  const currentFeedback = feedbackEvents[0];
  const warningCount = feedbackEvents.filter((event) => event.severity !== "good").length;

  const selectTechnique = (value: Technique) => {
    setTechnique(value);
    setSessionState("setup");
  };

  const resetSession = () => {
    setSessionState("setup");
  };

  return (
    <MobileAppShell active="waveform">
      <section className="border-b border-[rgba(13,43,92,0.1)] px-4 pb-3 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[1.16px] text-[#1b6bad]">WAVEFORM · AI Coach</p>
        <h1 className="mt-0.5 font-serif text-base font-bold text-[#0d2b5c]">Evaluasi Teknik Berbasis Kamera</h1>
        <div className="mt-3">
          <SegmentedControl
            value={technique}
            onChange={selectTechnique}
            items={[
              { value: "rjp", label: "Teknik RJP" },
              { value: "lifting", label: "Lifting & Moving" }
            ]}
          />
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-[#5c7299]">Output umpan balik</p>
          <div className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-[#edf2f8] p-1">
            {(["text", "audio"] as Output[]).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setOutput(item)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                  output === item ? "bg-white text-[#0d2b5c] shadow" : "text-[#5c7299]"
                }`}
              >
                {item === "text" ? "▤ Teks" : "⌁ Audio"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-3 px-4 py-4">
        <div className="rounded-3xl border border-[#d9e6f4] bg-white p-4 shadow-[0_18px_35px_-28px_rgba(13,43,92,0.6)]">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1px] text-[#c11828]">Setup kamera</p>
              <h2 className="mt-1 font-serif text-base font-bold text-[#0d2b5c]">{scenario.shortLabel} coaching loop</h2>
            </div>
            <span className="rounded-full bg-[#edf2f8] px-3 py-1 text-[10px] font-bold uppercase text-[#5c7299]">
              {output === "text" ? "Mode Teks" : "Mode Audio"}
            </span>
          </div>
          <p className="mt-3 text-xs leading-5 text-[#5c7299]">{scenario.setup}</p>
          <p className="mt-2 text-xs font-semibold leading-5 text-[#0d2b5c]">
            Izin kamera tidak wajib untuk mode prototipe; layar ini memakai simulasi event AI.
          </p>
          <div className="mt-3 grid gap-2">
            {scenario.checklist.map((item) => (
              <div key={item} className="flex items-start gap-2 rounded-2xl bg-[#f5f8fc] px-3 py-2 text-xs text-[#5c7299]">
                <span className="mt-0.5 text-[#1b6bad]">✓</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] bg-[#07111f] text-white shadow-[0_22px_45px_-25px_rgba(7,17,31,0.9)]">
          <div className="relative min-h-[376px] p-4">
            <div className="absolute inset-0 opacity-40">
              <div className="h-full w-full bg-[radial-gradient(circle_at_50%_36%,rgba(27,107,173,0.42),transparent_34%),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(0deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[length:100%_100%,42px_42px,42px_42px]" />
            </div>
            <div className="relative flex items-center justify-between">
              <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.8px] text-white/70">
                {sessionState === "running" ? "Live simulation" : sessionState === "paused" ? "Sesi dijeda" : "Siap mulai"}
              </span>
              <span className="rounded-full bg-[#c11828] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.8px]">
                REC mock
              </span>
            </div>

            <div className="relative mx-auto mt-8 h-44 w-32 rounded-[36px] border border-white/20 bg-white/5">
              <div className="absolute left-1/2 top-5 h-10 w-10 -translate-x-1/2 rounded-full border border-white/35 bg-white/10" />
              <div className="absolute left-1/2 top-[72px] h-20 w-16 -translate-x-1/2 rounded-[26px] border border-white/30 bg-white/10" />
              <div className="absolute left-4 top-24 h-16 w-5 -rotate-12 rounded-full bg-[#1b6bad]/60" />
              <div className="absolute right-4 top-24 h-16 w-5 rotate-12 rounded-full bg-[#1b6bad]/60" />
              <div className="absolute -bottom-4 left-6 h-20 w-5 rounded-full bg-white/15" />
              <div className="absolute -bottom-4 right-6 h-20 w-5 rounded-full bg-white/15" />
              <div className="absolute -left-12 top-20 rounded-full border border-dashed border-cyan-200/60 px-2 py-1 text-[9px] text-cyan-100">
                bahu
              </div>
              <div className="absolute -right-14 top-28 rounded-full border border-dashed border-cyan-200/60 px-2 py-1 text-[9px] text-cyan-100">
                tangan
              </div>
            </div>

            <p className="relative mx-auto mt-8 max-w-[286px] text-center text-xs leading-5 text-white/58">
              {scenario.frameGuide}
            </p>

            {sessionState !== "setup" ? (
              <div className={`relative mt-4 rounded-2xl border px-4 py-3 text-left ${severityStyles[currentFeedback.severity]}`}>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.9px]">{severityLabels[currentFeedback.severity]}</p>
                  <p className="text-[10px] font-semibold">
                    {output === "text" ? "Mode teks" : "Mode audio"}
                  </p>
                </div>
                <p className="mt-1 font-serif text-sm font-bold">{currentFeedback.title}</p>
                <p className="mt-1 text-xs leading-5 text-white/75">{currentFeedback.message}</p>
                {output === "audio" ? (
                  <p className="mt-2 rounded-full bg-white/10 px-3 py-1 text-[10px] font-semibold text-white/70">
                    Isyarat suara simulasi: “{currentFeedback.title}.”
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-3 gap-2 border-t border-white/10 p-3">
            <button
              type="button"
              onClick={() => setSessionState("running")}
              className="rounded-2xl bg-[#1b6bad] px-3 py-2.5 text-xs font-bold text-white"
            >
              Mulai sesi
            </button>
            <button
              type="button"
              onClick={() => setSessionState("paused")}
              className="rounded-2xl border border-white/15 px-3 py-2.5 text-xs font-bold text-white/75"
            >
              Jeda
            </button>
            <button
              type="button"
              onClick={resetSession}
              className="rounded-2xl border border-white/15 px-3 py-2.5 text-xs font-bold text-white/75"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[#d9e6f4] bg-white p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[1px] text-[#1b6bad]">Umpan Balik Langsung</p>
              <h2 className="mt-1 font-serif text-base font-bold text-[#0d2b5c]">
                {sessionState === "setup" ? "Menunggu sesi dimulai" : sessionState === "paused" ? "Sesi dijeda" : "Loop aktif"}
              </h2>
            </div>
            <div className="rounded-2xl bg-[#edf2f8] px-3 py-2 text-right">
              <p className="text-[10px] font-semibold uppercase text-[#5c7299]">Koreksi</p>
              <p className="font-serif text-lg font-bold text-[#c11828]">{warningCount}</p>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            {feedbackEvents.map((event) => (
              <div key={event.id} className="rounded-2xl border border-[#d9e6f4] bg-[#f5f8fc] px-3 py-2.5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.8px] text-[#5c7299]">
                    {event.timestampSeconds}s · {event.focusArea}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[9px] font-bold uppercase ${
                      event.severity === "good"
                        ? "bg-emerald-100 text-emerald-700"
                        : event.severity === "warning"
                          ? "bg-amber-100 text-amber-700"
                          : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {severityLabels[event.severity]}
                  </span>
                </div>
                <p className="mt-1 text-xs font-bold text-[#0d2b5c]">{event.title}</p>
                <p className="mt-1 text-xs leading-5 text-[#5c7299]">{event.message}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#d9e6f4] bg-white p-4">
          <p className="text-[10px] font-bold uppercase tracking-[1px] text-[#1b6bad]">Fokus deteksi</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {scenario.focusAreas.map((item) => (
              <span key={item} className="rounded-full bg-[#edf2f8] px-3 py-1.5 text-[11px] font-semibold text-[#0d2b5c]">
                {item}
              </span>
            ))}
          </div>
          <p className="mt-3 rounded-2xl bg-[#fff7ed] px-3 py-2 text-xs leading-5 text-[#9a3412]">
            Simulasi edukasi. Bukan validasi klinis, bukan penilaian kompetensi final, dan belum memproses video nyata.
          </p>
        </div>
      </section>
    </MobileAppShell>
  );
}
