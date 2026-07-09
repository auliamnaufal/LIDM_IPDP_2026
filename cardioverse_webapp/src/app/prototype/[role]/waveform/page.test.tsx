import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WaveFormPage from "./page";

describe("WaveFormPage", () => {
  it("renders the camera coach setup state", () => {
    render(<WaveFormPage />);

    expect(screen.getByText(/waveform · ai coach/i)).toBeInTheDocument();
    expect(screen.getByText(/evaluasi teknik berbasis kamera/i)).toBeInTheDocument();
    expect(screen.getByText(/tripod atau minta teman/i)).toBeInTheDocument();
    expect(screen.getByText(/izin kamera tidak wajib untuk mode prototipe/i)).toBeInTheDocument();
    expect(screen.getByText(/posisi tangan/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /mulai sesi/i })).toBeInTheDocument();
  });

  it("switches scenario content for lifting and moving", async () => {
    const user = userEvent.setup();

    render(<WaveFormPage />);

    await user.click(screen.getByRole("button", { name: /lifting & moving/i }));

    expect(screen.getAllByText(/punggung netral/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/komunikasi tim/i)[0]).toBeInTheDocument();
  });

  it("starts, pauses, and resets the simulated feedback loop", async () => {
    const user = userEvent.setup();

    render(<WaveFormPage />);

    await user.click(screen.getByRole("button", { name: /mulai sesi/i }));

    expect(screen.getByText(/umpan balik langsung/i)).toBeInTheDocument();
    expect(screen.getAllByText(/laju kompresi stabil/i)[0]).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /jeda/i }));

    expect(screen.getAllByText(/sesi dijeda/i)[0]).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /reset/i }));

    expect(screen.getByText(/izin kamera tidak wajib untuk mode prototipe/i)).toBeInTheDocument();
  });

  it("uses audio output labels when audio mode is selected", async () => {
    const user = userEvent.setup();

    render(<WaveFormPage />);

    await user.click(screen.getByRole("button", { name: /audio/i }));
    await user.click(screen.getByRole("button", { name: /mulai sesi/i }));

    expect(screen.getAllByText(/mode audio/i)[0]).toBeInTheDocument();
    expect(screen.getByText(/isyarat suara simulasi/i)).toBeInTheDocument();
  });
});
