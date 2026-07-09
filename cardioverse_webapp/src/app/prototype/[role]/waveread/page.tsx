"use client";

import { useEffect, useState } from "react";
import { MobileAppShell } from "@/components/mobile/mobile-app-shell";
import { Card, Eyebrow } from "@/components/mobile/ui";
import { EcgStripViewer } from "@/components/waveread/ecg-strip-viewer";
import { WavereadFeedback } from "@/components/waveread/waveread-feedback";
import { WavereadProgress } from "@/components/waveread/waveread-progress";
import { WavereadQuestionForm } from "@/components/waveread/waveread-question-form";
import {
  fetchNextWavereadCase,
  fetchWavereadProgress,
  submitWavereadAttempt,
  WAVEREAD_DISCLAIMER,
  type WavereadAttemptResult,
  type WavereadNextCase,
  type WavereadProgress as Progress,
} from "@/lib/waveread-api";

const userId = "demo-student";

type PageStatus = "loading" | "ready" | "submitting" | "feedback" | "error";

export default function WaveReadPage() {
  const [nextCase, setNextCase] = useState<WavereadNextCase | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [result, setResult] = useState<WavereadAttemptResult | null>(null);
  const [status, setStatus] = useState<PageStatus>("loading");
  const [message, setMessage] = useState("");

  async function loadCase() {
    setStatus("loading");
    setMessage("");
    setResult(null);

    try {
      const [caseData, progressData] = await Promise.all([
        fetchNextWavereadCase(userId),
        fetchWavereadProgress(userId),
      ]);
      setNextCase(caseData);
      setProgress(progressData);
      setStatus("ready");
    } catch {
      setNextCase(null);
      setStatus("error");
      setMessage(
        "Unable to load WAVEREAD case. Start the WAVEREAD API and try again.",
      );
    }
  }

  useEffect(() => {
    void loadCase();
  }, []);

  async function submitAnswer(answer: Record<string, string>) {
    if (!nextCase) {
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const attemptResult = await submitWavereadAttempt({
        userId,
        caseId: nextCase.case.id,
        questionId: nextCase.question.id,
        answer,
      });
      setResult(attemptResult);
      setStatus("feedback");
      try {
        setProgress(await fetchWavereadProgress(userId));
      } catch {
        setMessage("Answer saved. Progress will refresh with the next case.");
      }
    } catch {
      setStatus("ready");
      setMessage("Unable to score this answer. Your selection is still available.");
    }
  }

  const caseItem = nextCase?.case ?? null;
  const question = nextCase?.question ?? null;
  const isBusy = status === "loading" || status === "submitting";

  return (
    <MobileAppShell active="waveread">
      <section className="space-y-4 px-4 py-5 pb-6">
        <div>
          <Eyebrow>WAVEREAD · Adaptive drill</Eyebrow>
          <h1 className="mt-1 font-serif text-lg font-semibold leading-6 text-[#0d2b5c]">
            Interpretasi EKG berbasis data
          </h1>
          <p className="mt-2 text-xs leading-5 text-[#5c7299]">
            {WAVEREAD_DISCLAIMER}
          </p>
        </div>

        {status === "loading" ? (
          <Card className="p-5">
            <p className="text-sm font-medium text-[#0d2b5c]">
              Loading the next adaptive ECG case…
            </p>
          </Card>
        ) : null}

        {status === "error" ? (
          <Card className="p-5">
            <p className="text-sm leading-6 text-[#9f2433]">{message}</p>
            <button
              type="button"
              onClick={() => void loadCase()}
              className="mt-4 rounded-2xl bg-[#0d2b5c] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Try again
            </button>
          </Card>
        ) : null}

        {caseItem && question ? (
          <>
            <section className="rounded-2xl border border-[rgba(13,43,92,0.1)] bg-white px-4 py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Eyebrow>
                    {caseItem.source_dataset} · Record {caseItem.source_record_id}
                  </Eyebrow>
                  <p className="mt-1.5 text-sm font-semibold capitalize text-[#0d2b5c]">
                    {caseItem.primary_label.replaceAll("_", " ")}
                  </p>
                </div>
                <span className="rounded-full bg-[#edf7ff] px-3 py-1 text-[10px] font-semibold text-[#1b6bad]">
                  Difficulty {caseItem.difficulty_level ?? "estimated"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#5c7299]">
                Source annotation: {caseItem.is_expert_validated ? "expert validated" : "dataset label"}
              </p>
            </section>

            <section>
              <Eyebrow>Strip EKG — Lead II</Eyebrow>
              <EcgStripViewer caseItem={caseItem} />
            </section>

            <Card className="p-4">
              <Eyebrow>{question.question_type.replaceAll("_", " ")}</Eyebrow>
              <WavereadQuestionForm
                key={question.id}
                question={question}
                disabled={isBusy || status === "feedback"}
                onSubmit={(answer) => void submitAnswer(answer)}
              />
              {message && status !== "error" ? (
                <p className="mt-3 text-xs leading-5 text-[#9f2433]">{message}</p>
              ) : null}
            </Card>

            {result ? (
              <>
                <WavereadFeedback result={result} caseItem={caseItem} />
                <button
                  type="button"
                  onClick={() => void loadCase()}
                  className="w-full rounded-2xl bg-[#0d2b5c] px-5 py-3 text-sm font-semibold text-white"
                >
                  Next adaptive case
                </button>
              </>
            ) : null}
          </>
        ) : null}

        <WavereadProgress progress={progress} />
      </section>
    </MobileAppShell>
  );
}
