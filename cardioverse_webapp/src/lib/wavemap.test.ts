import { describe, expect, it } from "vitest";
import { mapPointerToViewBox, validateLeadPlacement } from "./wavemap";
import { WAVEMAP_VIEWBOX, wavemapTargets } from "@/content/wavemap";

describe("validateLeadPlacement", () => {
  it("marks a placement inside the tolerance zone as correct", () => {
    const result = validateLeadPlacement({
      leadId: "V1",
      point: wavemapTargets.V1.point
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

  it("keeps every electrode target inside the body viewbox", () => {
    for (const target of Object.values(wavemapTargets)) {
      expect(target.point.x).toBeGreaterThanOrEqual(0);
      expect(target.point.x).toBeLessThanOrEqual(WAVEMAP_VIEWBOX.width);
      expect(target.point.y).toBeGreaterThanOrEqual(0);
      expect(target.point.y).toBeLessThanOrEqual(WAVEMAP_VIEWBOX.height);
    }
  });

  it("maps precordial electrodes using the patient's anatomical left and right", () => {
    expect(wavemapTargets.V1.point.x).toBeLessThan(wavemapTargets.V2.point.x);
    expect(wavemapTargets.V3.point.x).toBeGreaterThan(wavemapTargets.V2.point.x);
    expect(wavemapTargets.V3.point.x).toBeLessThan(wavemapTargets.V4.point.x);
    expect(wavemapTargets.V4.point.y).toBeGreaterThan(wavemapTargets.V2.point.y);
    expect(wavemapTargets.V5.point.y).toBe(wavemapTargets.V4.point.y);
    expect(wavemapTargets.V6.point.y).toBe(wavemapTargets.V4.point.y);
  });
});

describe("mapPointerToViewBox", () => {
  it("converts browser pointer coordinates into SVG coordinates", () => {
    expect(
      mapPointerToViewBox(
        { clientX: 170, clientY: 270 },
        { left: 10, top: 20, width: 320, height: 500 },
        WAVEMAP_VIEWBOX
      )
    ).toEqual({ x: 160, y: 250 });
  });
});
