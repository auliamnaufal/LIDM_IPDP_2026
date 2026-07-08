import { dashboardSeed } from "@/content/dashboard-seed";
import { moduleCards } from "@/content/modules";
import type { DemoState, UserRole } from "./types";

export type DashboardViewModel = {
  role: UserRole;
  title: string;
  metricCards: Array<{ label: string; value: string }>;
  modules: typeof moduleCards;
};

export function buildDashboardView(
  role: UserRole,
  state: DemoState,
): DashboardViewModel {
  if (role === "instruktur") {
    return {
      role,
      title: "Dashboard Instruktur",
      metricCards: [
        { label: "Peserta aktif", value: `${dashboardSeed.instruktur.activeLearners}` },
        { label: "Topik terlemah", value: dashboardSeed.instruktur.weakestTopic },
        { label: "Sesi berikutnya", value: "WAVEREAD Kelas A" }
      ],
      modules: moduleCards
    };
  }

  return {
    role,
    title: "Dashboard Mahasiswa",
    metricCards: [
      { label: "Skor WAVEMAP", value: `${state.moduleProgress.wavemap.score}%` },
      { label: "Skor WAVEREAD", value: `${state.moduleProgress.waveread.score}%` },
      { label: "Rekomendasi", value: dashboardSeed.mahasiswa.recommendedModule }
    ],
    modules: moduleCards
  };
}
