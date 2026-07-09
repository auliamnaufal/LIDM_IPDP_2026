import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, vi } from "vitest";
import WaveReadPage from "./page";

const nextCaseResponse = {
  case: {
    id: 1,
    source_dataset: "ptb-xl",
    source_record_id: "00001",
    primary_label: "normal_ecg",
    difficulty_level: 1,
    skill_tags: ["p_wave_identification"],
    explanation:
      "Educational explanation: This ECG is labeled as normal in the source dataset.",
    rendered_paths: {
      lead_ii_strip:
        "/api/waveread/media/ptb-xl_00001_lead_ii_strip.svg",
      twelve_lead: null,
      single_lead_zoom: null,
    },
    is_expert_validated: true,
  },
  question: {
    id: 10,
    case_id: 1,
    question_type: "p_wave_question",
    prompt: "Are consistent P waves visible before each QRS complex?",
    options: ["Yes", "No", "Unclear"],
    skill_tags: ["p_wave_identification"],
    difficulty_level: 1,
  },
  selection_mode: "adaptive",
};

const progressResponse = {
  user_id: "demo-student",
  attempts_count: 0,
  mastery: [],
};

function jsonResponse(body: unknown, ok = true, status = 200) {
  return Promise.resolve({
    ok,
    status,
    json: () => Promise.resolve(body),
  } as Response);
}

function mockSuccessfulApi() {
  return vi.spyOn(global, "fetch").mockImplementation((input, init) => {
    const url = String(input);
    if (url.includes("/next-case")) {
      return jsonResponse(nextCaseResponse);
    }
    if (url.includes("/progress/me")) {
      return jsonResponse(progressResponse);
    }
    if (url.includes("/attempts") && init?.method === "POST") {
      return jsonResponse({
        score: 100,
        is_correct: true,
        error_tags: [],
        educational_disclaimer:
          "For educational simulation only. Not for clinical diagnosis.",
      });
    }
    throw new Error(`Unexpected request: ${url}`);
  });
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("WaveReadPage", () => {
  it("loads an adaptive PTB-XL case and renders its real strip", async () => {
    mockSuccessfulApi();

    render(<WaveReadPage />);

    expect(
      await screen.findByRole("img", { name: /source record 00001/i }),
    ).toHaveAttribute(
      "src",
      "http://localhost:8000/api/waveread/media/ptb-xl_00001_lead_ii_strip.svg",
    );
    expect(
      screen.getByRole("heading", {
        name: /are consistent p waves visible before each qrs complex/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/ptb-xl · record 00001/i)).toBeInTheDocument();
    expect(
      screen.getByText(
        "For educational simulation only. Not for clinical diagnosis.",
      ),
    ).toBeInTheDocument();
  });

  it("submits a structured answer and offers the next adaptive case", async () => {
    const user = userEvent.setup();
    const fetchMock = mockSuccessfulApi();

    render(<WaveReadPage />);

    await user.click(await screen.findByRole("radio", { name: "Yes" }));
    await user.click(
      screen.getByRole("button", { name: /check answer/i }),
    );

    expect(await screen.findByText(/score: 100/i)).toBeInTheDocument();
    expect(
      screen.getByText(/educational explanation: this ecg is labeled as normal/i),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /next adaptive case/i }),
    );

    await waitFor(() => {
      expect(
        fetchMock.mock.calls.filter(([input]) =>
          String(input).includes("/next-case"),
        ),
      ).toHaveLength(2);
    });
  });

  it("keeps the safety notice and retry action visible when the API fails", async () => {
    vi.spyOn(global, "fetch").mockRejectedValue(
      new Error("Failed to connect"),
    );

    render(<WaveReadPage />);

    expect(
      await screen.findByText(/unable to load waveread case/i),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /try again/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "For educational simulation only. Not for clinical diagnosis.",
      ),
    ).toBeInTheDocument();
  });
});
