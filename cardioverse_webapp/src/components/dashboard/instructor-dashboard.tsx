import { instructorSnapshot } from "@/content/mobile-demo";
import { Card, ProgressBar } from "@/components/mobile/ui";

export function InstructorDashboard() {
  return (
    <section className="space-y-4 px-4 py-5 pb-6">
      <section className="rounded-2xl bg-[#0d2b5c] p-5 text-white">
        <p className="text-[10px] uppercase tracking-[1.12px] text-white/60">Kelas Aktif</p>
        <h1 className="mt-1 font-serif text-lg font-semibold leading-7">
          {instructorSnapshot.className}
        </h1>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Metric label="Mahasiswa" value={instructorSnapshot.total} />
          <Metric label="Aktif Hari Ini" value={instructorSnapshot.active} highlight />
          <Metric label="Rerata Akurasi" value={`${instructorSnapshot.avgAccuracy}%`} />
        </div>
      </section>

      <button type="button" className="flex w-full items-center rounded-2xl bg-[#c11828] p-4 text-left text-white">
        <div className="flex-1">
          <h2 className="font-serif text-base font-bold">Mulai Sesi Kelas</h2>
          <p className="mt-0.5 text-xs text-white/75">Tampilkan EKG live untuk diskusi bersama.</p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#c11828]">▶</span>
      </button>

      <Card className="max-h-[534px] overflow-hidden">
        <div className="border-b border-[rgba(13,43,92,0.1)] px-4 py-3">
          <h2 className="text-sm font-semibold text-[#0d2b5c]">Daftar Mahasiswa</h2>
        </div>
        {instructorSnapshot.students.map((student) => (
          <div key={student.name} className="flex items-center gap-3 border-b border-[rgba(13,43,92,0.1)] px-4 py-3 last:border-b-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0d2b5c] text-[10px] font-bold text-white">
              {student.initials}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-[#0d2b5c]">{student.name}</p>
              <p className="text-xs text-[#5c7299]">♨ {student.meta}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <p className={`text-sm font-bold ${student.tone === "red" ? "text-[#dc2626]" : student.tone === "amber" ? "text-[#d97706]" : "text-[#16a34a]"}`}>
                {student.accuracy}%
              </p>
              <span className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${student.tone === "red" ? "bg-[#fee2e2] text-[#c11828]" : "bg-[#dbeafe] text-[#0d2b5c]"}`}>
                {student.status}
              </span>
            </div>
          </div>
        ))}
      </Card>

      <Card className="p-4">
        <h2 className="text-sm font-semibold text-[#0d2b5c]">Topik Lemah Kelas</h2>
        <div className="mt-4 space-y-3">
          {instructorSnapshot.weakTopics.map((topic) => (
            <div key={topic.topic}>
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-[#0d2b5c]">{topic.topic}</p>
                <p className="text-xs text-[#5c7299]">{topic.count} mhs · {topic.avg}%</p>
              </div>
              <div className="mt-1">
                <ProgressBar value={topic.avg} tone={topic.avg < 60 ? "red" : "amber"} />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  );
}

function Metric({ label, value, highlight = false }: { label: string; value: string | number; highlight?: boolean }) {
  return (
    <div>
      <p className="text-[9px] uppercase tracking-[0.62px] text-white/55">{label}</p>
      <p className={`mt-0.5 font-serif text-2xl font-bold leading-8 ${highlight ? "text-[#7dd3fc]" : ""}`}>{value}</p>
    </div>
  );
}
