import type { WavereadAttemptResult, WavereadCase } from "@/lib/waveread-api";

type WavereadFeedbackProps = {
  result?: WavereadAttemptResult | null;
  caseItem?: WavereadCase | null;
  status?: string;
};

export function WavereadFeedback({ result, caseItem, status }: WavereadFeedbackProps) {
  return (
    <section className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white p-4">
      <h2 className="font-serif text-base font-semibold text-[#0d2b5c]">Immediate feedback</h2>
      {status ? <p className="mt-3 text-sm text-[#5c7299]">{status}</p> : null}
      {result ? (
        <div className="mt-3 rounded-2xl bg-[#edf7ff] p-4 text-sm leading-6 text-[#0d2b5c]">
          <p className="font-semibold">Score: {result.score}</p>
          <p>{result.is_correct ? "Correct structured answer." : "Review missed skill tags."}</p>
          <p>Missed skills: {result.error_tags.length ? result.error_tags.join(", ") : "None"}</p>
        </div>
      ) : null}
      {caseItem ? (
        <p className="mt-3 text-sm leading-6 text-[#5c7299]">{caseItem.explanation}</p>
      ) : null}
    </section>
  );
}
