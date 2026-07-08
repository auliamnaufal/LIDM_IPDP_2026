import { describe, expect, it } from "vitest";
import { validateLeadPlacement } from "./wavemap";

describe("validateLeadPlacement", () => {
  it("marks a placement inside the tolerance zone as correct", () => {
    const result = validateLeadPlacement({
      leadId: "V1",
      point: { x: 48, y: 38 }
    });

    expect(result.correct).toBe(true);
    expect(result.hint).toMatch(/benar/i);
  });

  it("returns a hint when the point is outside the tolerance zone", () => {
    const result = validateLeadPlacement({
      leadId: "V1",
      point: { x: 10, y: 10 }
    });

    expect(result.correct).toBe(false);
    expect(result.hint).toMatch(/interkostal/i);
  });
});
