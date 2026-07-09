import Link from "next/link";
import { studentSnapshot } from "@/content/mobile-demo";
import { CardioIcon, type CardioIconName } from "@/components/mobile/icons";
import { Card, Eyebrow, ProgressBar } from "@/components/mobile/ui";

const moduleIcons: Record<string, CardioIconName> = {
  waveread: "ecg",
  wavemap: "leadMap",
  wavepulse: "heartPulse",
  waveform: "videoCoach"
};

function iconForModule(moduleKey: string): CardioIconName {
  return moduleIcons[moduleKey] ?? "dashboard";
}

export function StudentDashboard() {
  return (
    <section className="space-y-4 px-4 py-5 pb-6">
      <section className="relative overflow-hidden rounded-2xl bg-[#0d2b5c] p-5 text-white">
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-white/5" />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[1.12px] text-white/60">
              Selamat pagi
            </p>
            <h1 className="mt-1 font-serif text-xl font-semibold leading-7">
              {studentSnapshot.name}
            </h1>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-[#c11828]/20 px-3 py-1.5 text-xs font-bold text-[#ff8a95]">
            <CardioIcon name="flame" className="h-3.5 w-3.5" />
            {studentSnapshot.streak} hari
          </div>
        </div>
        <div className="relative mt-4 grid grid-cols-3 gap-3">
          <Metric label="Total Kasus" value={studentSnapshot.totalCases} />
          <Metric label="Akurasi" value={`${studentSnapshot.accuracy}%`} />
          <Metric label="Streak" value={studentSnapshot.streak} helper="hari berturut" />
        </div>
      </section>

      <Link
        href="/prototype/mahasiswa/waveread"
        className="flex items-center rounded-2xl bg-[#c11828] p-4 text-white"
      >
        <div className="min-w-0 flex-1 pr-4">
          <p className="text-[10px] font-semibold uppercase tracking-[1.12px] text-white/75">
            Drill Hari Ini
          </p>
          <h2 className="mt-1 font-serif text-base font-bold">WAVEREAD — Fokus AFib</h2>
          <p className="mt-0.5 text-xs leading-4 text-white/75">
            Akurasi AFib kamu 52%. Latihan ritme tidak teratur hari ini.
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-xl text-[#c11828]">
          <CardioIcon name="arrowRight" className="h-5 w-5" />
        </span>
      </Link>

      <Card className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#0d2b5c]">Akurasi Minggu Ini</h2>
            <p className="text-xs text-[#5c7299]">7 hari terakhir</p>
          </div>
          <div className="text-right">
            <p className="font-serif text-2xl font-bold text-[#0d2b5c]">78%</p>
            <p className="flex items-center justify-end gap-1 text-xs text-[#1b6bad]">
              <CardioIcon name="trendUp" className="h-3.5 w-3.5" />
              +8%
            </p>
          </div>
        </div>
        <div className="mt-4 grid h-16 grid-cols-7 items-end gap-1">
          {studentSnapshot.weekAccuracy.map((value, index) => (
            <div key={`${value}-${index}`} className="flex flex-col items-center gap-2">
              <div
                className={`w-full rounded-t ${index === 6 ? "bg-[#1b6bad]" : "bg-[#cfe0f2]"}`}
                style={{ height: `${value * 0.55}px` }}
              />
              <span className="text-[8px] text-[#5c7299]">
                {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][index]}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        {studentSnapshot.modules.map((module) => {
          const href = `/prototype/mahasiswa/${module.key}`;
          return (
            <Link
              key={module.key}
              href={href}
              aria-label={`${module.title} ${module.description}`}
              className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white p-4"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1b6bad]/10 text-[#0d2b5c]">
                <CardioIcon name={iconForModule(module.key)} className="h-4 w-4" />
              </span>
              <h2 className="mt-3 text-sm font-bold text-[#0d2b5c]">{module.title}</h2>
              <p className="mt-1 text-[11px] text-[#5c7299]">{module.description}</p>
              <div className="mt-3">
                <ProgressBar value={module.progress} />
                <p className="mt-1 text-[10px] font-semibold text-[#1b6bad]">{module.progress}%</p>
              </div>
            </Link>
          );
        })}
      </div>

      <Card className="overflow-hidden">
        <div className="border-b border-[rgba(13,43,92,0.1)] px-4 py-3">
          <h2 className="text-sm font-semibold text-[#0d2b5c]">Aktivitas Terbaru</h2>
        </div>
        {studentSnapshot.activity.map((item) => (
          <div key={`${item.module}-${item.label}`} className="flex items-center justify-between border-b border-[rgba(13,43,92,0.1)] px-4 py-3 last:border-b-0">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#1b6bad]/10 text-[#0d2b5c]">
                <CardioIcon name={iconForModule(item.module.toLowerCase())} className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-[#0d2b5c]">{item.module}</p>
                <p className="text-xs text-[#5c7299]">{item.label}</p>
              </div>
            </div>
            <p className={`text-sm font-bold ${item.score >= 80 ? "text-[#16a34a]" : "text-[#d97706]"}`}>
              {item.score}%
            </p>
          </div>
        ))}
      </Card>

      <section className="flex gap-3 rounded-2xl border border-[#f5cc7a] bg-[#fff8e6] p-4">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#fde68a] text-[#78350f]">
          <CardioIcon name="warning" className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-xs font-bold text-[#78350f]">Insight Pembelajaran</h2>
          <p className="mt-1 text-xs leading-[19.5px] text-[#92400e]">{studentSnapshot.insight}</p>
        </div>
      </section>
    </section>
  );
}

function Metric({ label, value, helper }: { label: string; value: string | number; helper?: string }) {
  return (
    <div>
      <p className="text-[9px] uppercase tracking-[0.62px] text-white/55">{label}</p>
      <p className="mt-0.5 font-serif text-2xl font-bold leading-8">{value}</p>
      {helper ? <p className="text-[9px] text-white/55">{helper}</p> : null}
    </div>
  );
}
