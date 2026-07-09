import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import WavePulsePage from "./page";

describe("WavePulsePage", () => {
  it("renders the CPR guide tab from Figma", () => {
    render(<WavePulsePage />);

    expect(screen.getAllByText(/wavepulse/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/modul pembelajaran cpr/i)).toBeInTheDocument();
    expect(screen.getByText(/algoritma bls dewasa/i)).toBeInTheDocument();
    expect(screen.getByText(/pastikan keamanan lokasi/i)).toBeInTheDocument();
  });

  it("switches to rhythm trainer and protocol states", async () => {
    const user = userEvent.setup();

    render(<WavePulsePage />);

    await user.click(screen.getByRole("button", { name: /latihan ritme/i }));
    expect(screen.getByText(/tekan tombol mengikuti ritme rjp/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /protokol 30:2/i }));
    expect(screen.getByText(/fase saat ini/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kompresi 1/i })).toBeInTheDocument();
  });

  it("updates rhythm feedback from tap cadence", async () => {
    const user = userEvent.setup();
    let now = 1_000;
    const dateSpy = vi.spyOn(Date, "now").mockImplementation(() => now);

    render(<WavePulsePage />);

    await user.click(screen.getByRole("button", { name: /latihan ritme/i }));
    const compressionButton = screen.getByRole("button", { name: /tekan/i });

    await user.pointer({ keys: "[MouseLeft]", target: compressionButton });
    now += 800;
    await user.pointer({ keys: "[MouseLeft]", target: compressionButton });
    expect(screen.getByText(/terlalu lambat/i)).toBeInTheDocument();
    expect(screen.getByText("75/mnt")).toBeInTheDocument();

    now += 300;
    await user.pointer({ keys: "[MouseLeft]", target: compressionButton });
    expect(screen.getByText(/ritme sempurna/i)).toBeInTheDocument();
    expect(screen.getByText("109/mnt")).toBeInTheDocument();

    now += 100;
    await user.pointer({ keys: "[MouseLeft]", target: compressionButton });
    expect(screen.getByText(/terlalu cepat/i)).toBeInTheDocument();
    expect(screen.getByText("150/mnt")).toBeInTheDocument();

    dateSpy.mockRestore();
  });

  it("advances the 30:2 protocol through compressions, breaths, and cycles", async () => {
    const user = userEvent.setup();

    render(<WavePulsePage />);

    await user.click(screen.getByRole("button", { name: /protokol 30:2/i }));

    const nextCompression = async () => {
      await user.pointer({ keys: "[MouseLeft]", target: screen.getByRole("button", { name: /kompresi/i }) });
    };

    for (let index = 0; index < 29; index += 1) {
      await nextCompression();
    }

    expect(screen.getByRole("button", { name: /kompresi 30/i })).toBeInTheDocument();

    await nextCompression();

    expect(screen.getByText(/2 napas bantuan/i)).toBeInTheDocument();
    expect(screen.getByText(/\/ 2/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /napas 1/i })).toBeInTheDocument();

    await user.pointer({ keys: "[MouseLeft]", target: screen.getByRole("button", { name: /napas 1/i }) });
    await user.pointer({ keys: "[MouseLeft]", target: screen.getByRole("button", { name: /napas 2/i }) });

    expect(screen.getByText(/30 kompresi dada/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /kompresi 1/i })).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
