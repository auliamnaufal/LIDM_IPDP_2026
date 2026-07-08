import { render, screen } from "@testing-library/react";
import WaveReadPage from "./page";

describe("WaveReadPage", () => {
  it("renders an SVG ECG strip and case analysis controls", () => {
    render(<WaveReadPage />);

    expect(screen.getByTestId("ecg-strip-svg")).toBeInTheDocument();
    expect(screen.getByLabelText(/keteraturan ritme/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /kirim analisis/i }),
    ).toBeInTheDocument();
  });
});
