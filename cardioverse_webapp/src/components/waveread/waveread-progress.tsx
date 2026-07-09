import type { WavereadProgress as Progress } from "@/lib/waveread-api";

type WavereadProgressProps = {
  progress?: Progress | null;
};

export function WavereadProgress({ progress }: WavereadProgressProps) {
  return (
    <section className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white p-4">
      <h2 className="font-serif text-base font-semibold text-[#0d2b5c]">Student progress</h2>
      <p className="mt-2 text-sm text-[#5c7299]">
        Attempts: {progress?.attempts_count ?? 0}
      </p>
      <div className="mt-4 space-y-3">
        {(progress?.mastery.length ? progress.mastery : [{ skill_tag: "No mastery rows yet", mastery_score: 0.5, attempts_count: 0, correct_count: 0 }]).map((item) => (
          <div key={item.skill_tag} className="rounded-2xl bg-[#f2f6fb] p-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium text-[#0d2b5c]">{item.skill_tag.replaceAll("_", " ")}</span>
              <span className="text-[#5c7299]">{Math.round(item.mastery_score * 100)}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-[#d4dee8]">
              <div
                className="h-2 rounded-full bg-[#1b6bad]"
                style={{ width: `${Math.round(item.mastery_score * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
