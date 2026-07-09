"use client";

import { useState } from "react";
import { translateWavereadText } from "@/lib/waveread-i18n";
import type { WavereadQuestion } from "@/lib/waveread-api";

type WavereadQuestionFormProps = {
  question?: WavereadQuestion | null;
  disabled?: boolean;
  onSubmit: (answer: Record<string, string>) => void;
};

export function WavereadQuestionForm({ question, disabled, onSubmit }: WavereadQuestionFormProps) {
  const [value, setValue] = useState("");

  return (
    <form
      className="mt-3 space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        if (question && value) {
          onSubmit({ value });
        }
      }}
    >
      <fieldset disabled={disabled || !question} className="space-y-2 disabled:opacity-60">
        <h2 className="text-sm font-semibold leading-5 text-[#0d2b5c]">
          {question
            ? translateWavereadText(question.prompt)
            : "Muat kasus adaptif untuk menampilkan pertanyaan terstruktur."}
        </h2>
        {(question?.options ?? ["Awaiting case"]).map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm ${
              value === option
                ? "border-[#1b6bad] bg-[#edf7ff] text-[#0d2b5c]"
                : "border-[#c8d8e8] bg-white text-[#5c7299]"
            }`}
          >
            <input
              type="radio"
              name="waveread-answer"
              value={option}
              checked={value === option}
              onChange={(event) => setValue(event.target.value)}
              className="h-4 w-4 accent-[#1b6bad]"
            />
            {translateWavereadText(option)}
          </label>
        ))}
      </fieldset>
      <button
        type="submit"
        disabled={disabled || !question || !value}
        className="w-full rounded-2xl bg-[#0d2b5c] px-5 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-[#9baabd]"
      >
        {disabled ? "Memeriksa jawaban…" : "Periksa jawaban"}
      </button>
    </form>
  );
}
