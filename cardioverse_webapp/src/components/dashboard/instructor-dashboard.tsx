import { DashboardShell } from "./dashboard-shell";
import { HeroPanel } from "./hero-panel";

export function InstructorDashboard() {
  return (
    <DashboardShell>
      <HeroPanel
        eyebrow="Ringkasan kelas"
        title="Pantau progres dan area lemah peserta"
        supportingText="Gunakan ringkasan kelas untuk menentukan fokus sesi pembelajaran berikutnya."
      />
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">Topik terlemah</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="rounded-2xl bg-slate-50 p-4">Penempatan lead prekordial</li>
            <li className="rounded-2xl bg-slate-50 p-4">Interpretasi QRS melebar</li>
          </ul>
        </section>
        <section className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h3 className="text-lg font-semibold text-slate-900">Daftar performa peserta</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-700">
            <li className="rounded-2xl bg-slate-50 p-4">Dina Pratama — skor terakhir 76</li>
            <li className="rounded-2xl bg-slate-50 p-4">Arga Saputra — skor terakhir 82</li>
          </ul>
        </section>
      </div>
    </DashboardShell>
  );
}
