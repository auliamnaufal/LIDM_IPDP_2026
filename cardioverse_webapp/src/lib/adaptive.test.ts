import { describe, expect, it } from "vitest";
import { getNextCase, getRecommendedModule } from "./adaptive";

describe("getRecommendedModule", () => {
  it("recommends WAVEREAD when interpretation weakness is stronger", () => {
    const moduleKey = getRecommendedModule({
      activeRole: "mahasiswa",
      currentUser: {
        email: "mahasiswa@cardioverse.id",
        role: "mahasiswa",
        name: "Dina Pratama"
      },
      lastVisitedPath: "/prototype/mahasiswa",
      viewedOnboarding: [],
      recentActivity: [],
      moduleProgress: {
        wavemap: { completed: 3, score: 82, weakTopics: ["lead-prekordial"] },
        waveread: { completed: 1, score: 61, weakTopics: ["qrs-width"] }
      }
    });

    expect(moduleKey).toBe("waveread");
  });
});

describe("getNextCase", () => {
  it("routes the learner to a reinforcement case when QRS width is weak", () => {
    const nextCase = getNextCase("case-sinus-01", ["qrs-width"]);

    expect(nextCase.id).toBe("case-bbb-02");
    expect(nextCase.focusTopic).toBe("qrs-width");
  });
});
