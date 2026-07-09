import {
  type WavemapPoint,
  wavemapTargets
} from "@/content/wavemap";

export type LeadPlacementAttempt = {
  leadId: keyof typeof wavemapTargets;
  point: WavemapPoint;
};

export type LeadPlacementResult = {
  correct: boolean;
  distance: number;
  hint: string;
};

export function validateLeadPlacement(
  input: LeadPlacementAttempt,
): LeadPlacementResult {
  const target = wavemapTargets[input.leadId];
  const distance = Math.sqrt(
    (input.point.x - target.point.x) ** 2 +
      (input.point.y - target.point.y) ** 2,
  );

  const correct = distance <= target.tolerance;

  return {
    correct,
    distance,
    hint: correct ? target.success : target.hint
  };
}

export function mapPointerToViewBox(
  pointer: { clientX: number; clientY: number },
  bounds: Pick<DOMRect, "left" | "top" | "width" | "height">,
  viewBox: { width: number; height: number }
): WavemapPoint {
  return {
    x: ((pointer.clientX - bounds.left) / bounds.width) * viewBox.width,
    y: ((pointer.clientY - bounds.top) / bounds.height) * viewBox.height
  };
}
