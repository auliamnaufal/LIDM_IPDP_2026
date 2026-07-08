import Link from "next/link";
import { DashboardShell } from "./dashboard-shell";
import { HeroPanel } from "./hero-panel";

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
    <DashboardShell>
      <HeroPanel
        eyebrow="Latihan hari ini"
        title={`${recommendedModuleLabel} direkomendasikan untuk ${learnerName}`}
        supportingText="Mulai latihan harian yang dipilih dari performa dan area kelemahan terakhir."
        aside={
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
              Streak
            </p>
            <p className="mt-2 text-3xl font-semibold">{currentStreak} hari</p>
          </div>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">
            Performa pembelajaran
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Ringkasan akurasi, progres modul, dan fokus latihan berikutnya.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Akurasi</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">84%</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Drill selesai</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">12</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Fokus</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">QRS width</p>
            </div>
          </div>
        </section>
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">
            Aktivitas terbaru
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Lihat modul dan kasus yang terakhir diselesaikan.
          </p>
          <ul className="mt-5 space-y-3">
            <li className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              Kasus bundle branch block selesai — skor 76
            </li>
            <li className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              Simulasi penempatan lead prekordial selesai — skor 85
            </li>
          </ul>
        </section>
      </div>

      <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Akses modul</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Buka modul inti untuk melanjutkan latihan penempatan lead atau
              interpretasi EKG.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/prototype/mahasiswa/wavemap"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
            >
              Buka WAVEMAP
            </Link>
            <Link
              href="/prototype/mahasiswa/waveread"
              className="inline-flex items-center justify-center rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-100"
            >
              Buka WAVEREAD
            </Link>
          </div>
        </div>
      </section>
    </DashboardShell>
  );
}
