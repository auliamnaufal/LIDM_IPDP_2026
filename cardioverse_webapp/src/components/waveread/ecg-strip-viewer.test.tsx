import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { EcgStripViewer } from "./ecg-strip-viewer";

const caseItem = {
  id: 1,
  source_dataset: "ptb-xl",
  source_record_id: "00001",
  primary_label: "normal_ecg",
  difficulty_level: 1,
  skill_tags: ["rhythm_regular"],
  explanation: "Educational explanation",
  rendered_paths: {
    lead_ii_strip: "/api/waveread/media/ptb-xl_00001_lead_ii_strip.svg",
    twelve_lead: null,
    single_lead_zoom: null,
  },
  is_expert_validated: true,
};

describe("EcgStripViewer", () => {
  it("zooms in fixed steps and resets zoom with scroll position", async () => {
    const user = userEvent.setup();
    render(<EcgStripViewer caseItem={caseItem} />);

    const image = screen.getByTestId("ecg-strip-image");
    const viewport = screen.getByTestId("ecg-scroll-viewport");
    const zoomIn = screen.getByRole("button", { name: "Perbesar EKG" });
    const zoomOut = screen.getByRole("button", { name: "Perkecil EKG" });

    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(image).toHaveStyle({ width: "200%" });
    expect(zoomOut).toBeDisabled();

    await user.click(zoomIn);

    expect(screen.getByText("125%")).toBeInTheDocument();
    expect(image).toHaveStyle({ width: "250%" });

    viewport.scrollLeft = 120;
    viewport.scrollTop = 60;
    await user.click(
      screen.getByRole("button", { name: "Reset zoom EKG" }),
    );

    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(viewport.scrollLeft).toBe(0);
    expect(viewport.scrollTop).toBe(0);
  });

  it("stops zooming at 300 percent", async () => {
    const user = userEvent.setup();
    render(<EcgStripViewer caseItem={caseItem} />);
    const zoomIn = screen.getByRole("button", { name: "Perbesar EKG" });

    for (let step = 0; step < 8; step += 1) {
      await user.click(zoomIn);
    }

    expect(screen.getByText("300%")).toBeInTheDocument();
    expect(zoomIn).toBeDisabled();
  });
});
