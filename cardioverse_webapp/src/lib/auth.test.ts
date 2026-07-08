import { describe, expect, it } from "vitest";
import { validateDemoLogin } from "./auth";

describe("validateDemoLogin", () => {
  it("returns the inferred student account for valid credentials", () => {
    const account = validateDemoLogin("mahasiswa@cardioverse.id", "cardio123");

    expect(account?.role).toBe("mahasiswa");
    expect(account?.name).toBe("Dina Pratama");
  });

  it("returns null for invalid credentials", () => {
    expect(validateDemoLogin("wrong@cardioverse.id", "wrong")).toBeNull();
  });
});
