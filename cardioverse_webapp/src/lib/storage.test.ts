import { beforeEach, describe, expect, it } from "vitest";
import { getStoredDemoState, saveDemoState } from "./storage";

beforeEach(() => {
  window.localStorage.clear();
});

describe("storage", () => {
  it("returns default state when storage is empty", () => {
    expect(getStoredDemoState().activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().currentUser).toBeNull();
    expect(getStoredDemoState().recentActivity).toEqual([]);
    expect(getStoredDemoState().moduleProgress.wavemap.completed).toBe(0);
  });

  it("persists and restores demo state", () => {
    saveDemoState({
      activeRole: "mahasiswa",
      lastVisitedPath: "/prototype/mahasiswa",
      viewedOnboarding: ["wavemap"],
      moduleProgress: {
        wavemap: { completed: 1, score: 82, weakTopics: ["lead-prekordial"] },
        waveread: { completed: 2, score: 76, weakTopics: ["qrs-width"] }
      }
    });

    expect(getStoredDemoState().activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().moduleProgress.waveread.weakTopics).toEqual([
      "qrs-width"
    ]);
  });
});
