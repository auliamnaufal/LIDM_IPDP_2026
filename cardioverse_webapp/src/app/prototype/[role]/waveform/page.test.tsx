import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WaveFormPage from "./page";

describe("WaveFormPage", () => {
  it("renders the Figma camera coach permission state", () => {
    render(<WaveFormPage />);

    expect(screen.getByText(/waveform · ai coach/i)).toBeInTheDocument();
    expect(screen.getByText(/evaluasi teknik berbasis kamera/i)).toBeInTheDocument();
    expect(screen.getByText(/izin kamera diperlukan/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /aktifkan kamera/i })).toBeInTheDocument();
  });

  it("shows demo feedback when continuing without camera", async () => {
    const user = userEvent.setup();

    render(<WaveFormPage />);

    await user.click(screen.getByRole("button", { name: /lanjutkan tanpa kamera/i }));

    expect(screen.getByText(/posisi tangan sudah benar/i)).toBeInTheDocument();
  });
});
