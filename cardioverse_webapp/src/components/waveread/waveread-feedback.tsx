import type { WavereadAttemptResult, WavereadCase } from "@/lib/waveread-api";
import {
  translateWavereadExplanation,
  translateWavereadText,
} from "@/lib/waveread-i18n";

type WavereadFeedbackProps = {
  result?: WavereadAttemptResult | null;
  caseItem?: WavereadCase | null;
  status?: string;
};

export function WavereadFeedback({ result, caseItem, status }: WavereadFeedbackProps) {
  return (
    <section className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white p-4">
      <h2 className="font-serif text-base font-semibold text-[#0d2b5c]">Umpan balik langsung</h2>
      {status ? <p className="mt-3 text-sm text-[#5c7299]">{status}</p> : null}
      {result ? (
        <div className="mt-3 rounded-2xl bg-[#edf7ff] p-4 text-sm leading-6 text-[#0d2b5c]">
          <p className="font-semibold">Skor: {result.score}</p>
          <p>
            {result.is_correct
              ? "Jawaban terstruktur sudah tepat."
              : "Jawaban belum tepat. Tinjau kembali materi berikut."}
          </p>
          <p>
            Materi yang perlu ditinjau:{" "}
            {result.error_tags.length
              ? result.error_tags.map(translateWavereadText).join(", ")
              : "Tidak ada"}
          </p>
        </div>
      ) : null}
      {caseItem ? (
        <p className="mt-3 text-sm leading-6 text-[#5c7299]">
          {translateWavereadExplanation(caseItem.primary_label)}
        </p>
      ) : null}
    </section>
  );
}
