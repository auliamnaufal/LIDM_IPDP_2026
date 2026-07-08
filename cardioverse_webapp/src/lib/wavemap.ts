import { wavemapTargets } from "@/content/wavemap";

export type LeadPlacementAttempt = {
  leadId: keyof typeof wavemapTargets;
  point: { x: number; y: number };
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
