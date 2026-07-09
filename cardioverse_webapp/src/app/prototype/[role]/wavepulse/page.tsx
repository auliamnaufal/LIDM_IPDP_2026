"use client";

import { useEffect, useRef, useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { SegmentedControl } from "@/components/mobile/ui";
import { cprSteps } from "@/content/mobile-demo";

type Tab = "guide" | "rhythm" | "protocol";
type RhythmQuality = "idle" | "slow" | "fast" | "good";
type ProtocolPhase = "compress" | "breathe";

const rhythmFeedback: Record<RhythmQuality, { text: string; color: string; background: string; border: string }> = {
  idle: {
    text: "Tekan tombol mengikuti ritme RJP",
    color: "#1b6bad",
    background: "rgba(27,107,173,0.07)",
    border: "#9bc5e8"
  },
  slow: {
    text: "Terlalu lambat — percepat kompresi!",
    color: "#d97706",
    background: "#fff8e6",
    border: "rgba(217,119,6,0.35)"
  },
  fast: {
    text: "Terlalu cepat — perlambat sedikit!",
    color: "#d97706",
    background: "#fff8e6",
    border: "rgba(217,119,6,0.35)"
  },
  good: {
    text: "Ritme sempurna! Pertahankan.",
    color: "#16a34a",
    background: "#f0fdf4",
    border: "rgba(22,163,74,0.35)"
  }
};

export default function WavePulsePage() {
  const [tab, setTab] = useState<Tab>("guide");

  return (
    <MobileAppShell active="wavepulse">
      <section className="px-4 py-5">
        <p className="text-[11px] font-semibold uppercase tracking-[1.16px] text-[#1b6bad]">WAVEPULSE</p>
        <h1 className="mt-0.5 font-serif text-lg font-bold text-[#0d2b5c]">Modul Pembelajaran CPR</h1>
        <div className="mt-4">
          <SegmentedControl
            value={tab}
            onChange={setTab}
            items={[
              { value: "guide", label: "Panduan" },
              { value: "rhythm", label: "Latihan Ritme" },
              { value: "protocol", label: "Protokol 30:2" }
            ]}
          />
        </div>
      </section>
      {tab === "guide" ? <Guide /> : null}
      {tab === "rhythm" ? <RhythmTrainer /> : null}
      {tab === "protocol" ? <Protocol /> : null}
    </MobileAppShell>
  );
}

function Guide() {
  return (
    <section className="space-y-2.5 px-4 pb-6">
      <div className="rounded-2xl border border-[#f1c8cb] bg-[#c11828]/[0.03] px-4 py-3">
        <p className="text-xs font-semibold text-[#c11828]">⚡ Algoritma BLS Dewasa</p>
        <p className="mt-0.5 text-xs text-[#5c7299]">American Heart Association 2020</p>
      </div>
      {cprSteps.map((step, index) => (
        <button
          key={step.title}
          type="button"
          className="flex h-[60px] w-full items-center gap-3 rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white px-4 text-left"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#0d2b5c]/[0.06]">{step.emoji}</span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-bold text-[#0d2b5c]">{index + 1}. {step.title}</span>
            <span className="block truncate text-[10px] font-medium text-[#5c7299]">{step.desc}</span>
          </span>
          <span className="text-[#5c7299]">⌄</span>
        </button>
      ))}
    </section>
  );
}

function RhythmTrainer() {
  const [tapTimes, setTapTimes] = useState<number[]>([]);
  const [rate, setRate] = useState(0);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startRef = useRef(0);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const quality: RhythmQuality = rate === 0 ? "idle" : rate < 100 ? "slow" : rate > 120 ? "fast" : "good";
  const feedback = rhythmFeedback[quality];

  const handleTap = () => {
    const now = Date.now();

    setTapTimes((currentTapTimes) => {
      const updatedTapTimes = [...currentTapTimes, now].filter((tapTime) => now - tapTime < 6_000);

      if (updatedTapTimes.length >= 2) {
        const intervals = updatedTapTimes.slice(1).map((tapTime, index) => tapTime - updatedTapTimes[index]);
        const averageInterval = intervals.reduce((total, interval) => total + interval, 0) / intervals.length;
        setRate(Math.round(60_000 / averageInterval));
      }

      return updatedTapTimes;
    });

    setCount((currentCount) => currentCount + 1);

    if (!active) {
      setActive(true);
      startRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setElapsed(Math.floor((Date.now() - startRef.current) / 1_000));
      }, 500);
    }
  };

  const reset = () => {
    setTapTimes([]);
    setRate(0);
    setCount(0);
    setActive(false);
    setElapsed(0);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  return (
    <section className="flex flex-col items-center px-4 py-6">
      <div
        className="w-full rounded-2xl border px-4 py-3 text-center"
        style={{ background: feedback.background, borderColor: feedback.border }}
      >
        <p className="text-sm font-semibold" style={{ color: feedback.color }}>
          {feedback.text}
        </p>
        <p className="text-xs text-[#5c7299]">Target: 100–120 kompresi/menit</p>
      </div>
      <div className="mt-5 grid w-full grid-cols-3 gap-3">
        <Stat label="Laju" value={rate ? `${rate}/mnt` : "—"} color={feedback.color} />
        <Stat label="Kompresi" value={count} />
        <Stat label="Waktu" value={`${elapsed}s`} muted />
      </div>
      <button
        type="button"
        onPointerDown={handleTap}
        className="mt-5 flex h-40 w-40 touch-manipulation select-none flex-col items-center justify-center rounded-full text-white shadow-[0_10px_18px_rgba(0,0,0,0.16)] active:scale-95"
        style={{ background: feedback.color }}
      >
        <span className="text-5xl">♥</span>
        <span className="mt-1 text-xs font-bold">TEKAN</span>
      </button>
      <p className="mt-5 text-center text-xs text-[#5c7299]">Tekan tombol setiap kali melakukan kompresi dada</p>
      {active ? (
        <button type="button" onClick={reset} className="mt-3 text-xs font-semibold text-[#0d2b5c]">
          ↻ Reset Latihan
        </button>
      ) : null}
    </section>
  );
}

function Protocol() {
  const [phase, setPhase] = useState<ProtocolPhase>("compress");
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [running, setRunning] = useState(false);

  const isCompress = phase === "compress";
  const maxForPhase = isCompress ? 30 : 2;
  const progress = ((count + 1) / maxForPhase) * 100;

  const handlePress = () => {
    if (!running) {
      setRunning(true);
    }

    const nextCount = count + 1;

    if (nextCount >= maxForPhase) {
      if (isCompress) {
        setPhase("breathe");
        setCount(0);
      } else {
        setPhase("compress");
        setCount(0);
        setCycles((currentCycles) => currentCycles + 1);
      }
      return;
    }

    setCount(nextCount);
  };

  const reset = () => {
    setPhase("compress");
    setCount(0);
    setCycles(0);
    setRunning(false);
  };

  const ringRadius = 44;
  const ringCircumference = 2 * Math.PI * ringRadius;

  return (
    <section className="flex flex-col items-center px-4 py-6">
      <div className={`w-full rounded-2xl px-4 py-3 text-center text-white ${isCompress ? "bg-[#0d2b5c]" : "bg-[#1b6bad]"}`}>
        <p className="text-[10px] uppercase tracking-[1.12px] text-white/70">Fase Saat Ini</p>
        <h2 className="mt-1 font-serif text-lg font-bold">{isCompress ? "30 Kompresi Dada" : "2 Napas Bantuan"}</h2>
        <p className="text-xs text-white/75">{isCompress ? "Tekan 30x kuat dan cepat" : "Masukkan 2 napas, 1 detik/napas"}</p>
      </div>
      <div className="relative mt-6 h-40 w-40">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={ringRadius} fill="none" stroke="#e6eef8" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={ringRadius}
            fill="none"
            stroke={isCompress ? "#0d2b5c" : "#1b6bad"}
            strokeDasharray={ringCircumference}
            strokeDashoffset={ringCircumference * (1 - progress / 100)}
            strokeLinecap="round"
            strokeWidth="8"
            className="transition-[stroke-dashoffset]"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className={`font-serif text-3xl font-bold ${isCompress ? "text-[#0d2b5c]" : "text-[#1b6bad]"}`}>{count}</p>
          <p className="text-xs text-[#5c7299]">/ {maxForPhase}</p>
        </div>
      </div>
      <div className="mt-5 flex items-center gap-5 text-center">
        <div>
          <p className="text-[10px] text-[#5c7299]">Siklus Selesai</p>
          <p className="font-serif text-xl font-bold text-[#0d2b5c]">{cycles}</p>
        </div>
        <div className="h-10 w-px bg-[rgba(13,43,92,0.1)]" />
        <div>
          <p className="text-[10px] text-[#5c7299]">Fase</p>
          <p className="font-serif text-xl font-bold text-[#0d2b5c]">{isCompress ? "RJP" : "Nafas"}</p>
        </div>
      </div>
      <button
        type="button"
        onPointerDown={handlePress}
        className={`mt-5 h-14 touch-manipulation rounded-2xl px-8 text-sm font-bold text-white shadow active:scale-95 ${
          isCompress ? "bg-[#0d2b5c]" : "bg-[#1b6bad]"
        }`}
      >
        {isCompress ? `Kompresi ${count + 1}` : `Napas ${count + 1}`}
      </button>
      {running ? (
        <button type="button" onClick={reset} className="mt-3 text-xs font-semibold text-[#0d2b5c]">
          ↻ Reset
        </button>
      ) : null}
    </section>
  );
}

function Stat({
  label,
  value,
  color,
  muted = false
}: {
  label: string;
  value: string | number;
  color?: string;
  muted?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white px-1 py-3 text-center">
      <p className="text-[10px] uppercase tracking-[0.62px] text-[#5c7299]">{label}</p>
      <p className={`mt-0.5 font-serif text-xl font-bold ${muted ? "text-[#5c7299]" : "text-[#0d2b5c]"}`} style={color ? { color } : undefined}>
        {value}
      </p>
    </div>
  );
}
