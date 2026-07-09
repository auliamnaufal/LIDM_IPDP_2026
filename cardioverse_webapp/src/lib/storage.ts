import type { DemoState } from "./types";

const STORAGE_KEY = "cardioverse-demo-state";

const defaultState: DemoState = {
  activeRole: "mahasiswa",
  currentUser: null,
  lastVisitedPath: "/prototype/mahasiswa",
  viewedOnboarding: [],
  moduleProgress: {
    wavemap: { completed: 0, score: 0, weakTopics: [] },
    waveread: { completed: 0, score: 0, weakTopics: [] },
    wavepulse: { completed: 0, score: 0, weakTopics: [] },
    waveform: { completed: 0, score: 0, weakTopics: [] }
  },
  recentActivity: []
};

export function getStoredDemoState(): DemoState {
  if (typeof window === "undefined") {
    return defaultState;
  }

  const rawValue = window.localStorage.getItem(STORAGE_KEY);

  if (!rawValue) {
    return defaultState;
  }

  return {
    ...defaultState,
    ...JSON.parse(rawValue)
  };
}

export function saveDemoState(nextState: DemoState): void {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState));
}
