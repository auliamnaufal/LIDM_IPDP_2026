import { wavereadCases, type WavereadCase } from "@/content/waveread";
import type { DemoState, ModuleKey } from "./types";

export function getRecommendedModule(state: DemoState): ModuleKey {
  return state.moduleProgress.waveread.score <= state.moduleProgress.wavemap.score
    ? "waveread"
    : "wavemap";
}

export function getNextCase(caseId: string, mistakes: string[]): WavereadCase {
  if (mistakes.includes("qrs-width")) {
    return wavereadCases.find((caseItem) => caseItem.id === "case-bbb-02")!;
  }

  return (
    wavereadCases.find((caseItem) => caseItem.id !== caseId) ??
    wavereadCases[0]
  );
}
