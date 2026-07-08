import { beforeEach, describe, expect, it } from "vitest";
import { getStoredDemoState } from "./storage";
import { loginWithDemoAccount, logoutDemoAccount } from "./demo-state";

beforeEach(() => {
  window.localStorage.clear();
});

describe("demo session helpers", () => {
  it("logs in a student account and persists the inferred role", () => {
    const state = loginWithDemoAccount("mahasiswa@cardioverse.id", "cardio123");

    expect(state?.activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().activeRole).toBe("mahasiswa");
    expect(getStoredDemoState().currentUser?.email).toBe(
      "mahasiswa@cardioverse.id",
    );
  });

  it("clears the session on logout", () => {
    loginWithDemoAccount("instruktur@cardioverse.id", "cardio123");
    const nextState = logoutDemoAccount();

    expect(nextState.currentUser).toBeNull();
  });
});
