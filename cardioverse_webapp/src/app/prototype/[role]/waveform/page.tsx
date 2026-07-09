"use client";

import { useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { SegmentedControl } from "@/components/mobile/ui";
import { waveformFeedback } from "@/content/mobile-demo";

type Technique = "rjp" | "lifting";
type Output = "text" | "audio";

export default function WaveFormPage() {
  const [technique, setTechnique] = useState<Technique>("rjp");
  const [output, setOutput] = useState<Output>("text");
  const [demo, setDemo] = useState(false);

  return (
    <MobileAppShell active="waveform">
      <section className="border-b border-[rgba(13,43,92,0.1)] px-4 pb-3 pt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[1.16px] text-[#1b6bad]">WAVEFORM · AI Coach</p>
        <h1 className="mt-0.5 font-serif text-base font-bold text-[#0d2b5c]">Evaluasi Teknik Berbasis Kamera</h1>
        <div className="mt-3">
          <SegmentedControl
            value={technique}
            onChange={setTechnique}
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

      <section className="px-4 py-4">
        <div className="flex min-h-[444px] flex-col items-center justify-center rounded-2xl bg-[#0d1b2a] p-6 text-center text-white">
          {demo ? (
            <div className="w-full text-left">
              <p className="text-center font-serif text-base font-semibold">Umpan Balik Demo</p>
              <div className="mt-5 space-y-3">
                {waveformFeedback.map((item) => (
                  <div
                    key={item.text}
                    className={`rounded-2xl border px-4 py-3 text-xs leading-5 ${
                      item.type === "good"
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-100"
                        : "border-amber-300/30 bg-amber-300/10 text-amber-100"
                    }`}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#1b6bad]/20 text-3xl text-[#1b6bad]">
                ▣
              </div>
              <h2 className="mt-4 font-serif text-sm font-semibold">Izin Kamera Diperlukan</h2>
              <p className="mt-2 max-w-[308px] text-xs leading-[19.5px] text-white/50">
                AI Coach memerlukan akses kamera untuk menganalisis postur dan teknik secara real-time.
              </p>
              <button type="button" className="mt-5 rounded-2xl bg-[#1b6bad] px-5 py-2.5 text-sm font-semibold">
                Aktifkan Kamera
              </button>
              <button
                type="button"
                onClick={() => setDemo(true)}
                className="mt-4 text-xs font-medium text-white/40 underline"
              >
                Lanjutkan tanpa kamera (demo)
              </button>
            </>
          )}
        </div>
      </section>
    </MobileAppShell>
  );
}
