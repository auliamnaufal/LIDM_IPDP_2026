export const WAVEREAD_DISCLAIMER =
  "For educational simulation only. Not for clinical diagnosis.";

export type WavereadCase = {
  id: number;
  source_dataset: string;
  source_record_id: string;
  primary_label: string;
  difficulty_level: number | null;
  skill_tags: string[];
  explanation: string;
  rendered_paths: {
    lead_ii_strip?: string | null;
    twelve_lead?: string | null;
    single_lead_zoom?: string | null;
  };
  is_expert_validated: boolean;
};

export type WavereadQuestion = {
  id: number;
  case_id: number;
  question_type: string;
  prompt: string;
  options: string[];
  skill_tags: string[];
  difficulty_level: number | null;
};

export type WavereadNextCase = {
  case: WavereadCase;
  questions: WavereadQuestion[];
  selection_mode: string;
};

export type WavereadAttemptResult = {
  score: number;
  is_correct: boolean;
  error_tags: string[];
  educational_disclaimer: string;
};

export type WavereadProgress = {
  user_id: string;
  attempts_count: number;
  mastery: Array<{
    skill_tag: string;
    mastery_score: number;
    attempts_count: number;
    correct_count: number;
  }>;
};

const apiBase = process.env.NEXT_PUBLIC_WAVEREAD_API_BASE ?? "http://localhost:8000";

export function resolveWavereadMediaUrl(path?: string | null) {
  if (!path) {
    return null;
  }
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  return `${apiBase}${path}`;
}

export async function fetchNextWavereadCase(userId = "demo-student") {
  const response = await fetch(`${apiBase}/api/waveread/next-case?user_id=${userId}`);
  if (!response.ok) {
    throw new Error(response.status === 404
      ? "No WAVEREAD cases available. Run the ingestion command first."
      : "Unable to load WAVEREAD case.");
  }
  return response.json() as Promise<WavereadNextCase>;
}

export async function submitWavereadAttempt(params: {
  userId: string;
  caseId: number;
  questionId: number;
  answer: Record<string, string>;
}) {
  const response = await fetch(`${apiBase}/api/waveread/attempts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: params.userId,
      case_id: params.caseId,
      question_id: params.questionId,
      answer: params.answer,
      response_time_seconds: 0,
    }),
  });
  if (!response.ok) {
    throw new Error("Unable to submit WAVEREAD attempt.");
  }
  return response.json() as Promise<WavereadAttemptResult>;
}

export async function fetchWavereadProgress(userId = "demo-student") {
  const response = await fetch(`${apiBase}/api/waveread/progress/me?user_id=${userId}`);
  if (!response.ok) {
    throw new Error("Unable to load WAVEREAD progress.");
  }
  return response.json() as Promise<WavereadProgress>;
}
