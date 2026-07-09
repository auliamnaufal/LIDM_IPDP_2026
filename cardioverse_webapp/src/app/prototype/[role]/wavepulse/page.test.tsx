import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";
import WavePulsePage from "./page";

describe("WavePulsePage", () => {
  it("renders the CPR guide tab from Figma", () => {
    render(<WavePulsePage />);

    expect(screen.getAllByText(/wavepulse/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/modul pembelajaran cpr/i)).toBeInTheDocument();
    expect(screen.getByText(/panduan bhd dan cpr dewasa/i)).toBeInTheDocument();
    expect(screen.getByText(/pastikan keamanan lokasi/i)).toBeInTheDocument();
  });

  it("opens one PDF-aligned guide detail at a time", async () => {
    const user = userEvent.setup();
    render(<WavePulsePage />);

    const safety = screen.getByRole("button", { name: /pastikan keamanan lokasi/i });
    const response = screen.getByRole("button", { name: /cek respons dan pernapasan/i });

    expect(safety).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByText(/permukaan yang rata/i)).not.toBeInTheDocument();

    await user.click(safety);
    expect(safety).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/permukaan yang rata/i)).toBeInTheDocument();

    await user.click(response);
    expect(safety).toHaveAttribute("aria-expanded", "false");
    expect(response).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(/gasping/i)).toBeInTheDocument();
  });

  it("includes compression, reassessment, stopping, and AED guidance from the supplied PDF", async () => {
    const user = userEvent.setup();
    render(<WavePulsePage />);

    await user.click(screen.getByRole("button", { name: /kualitas kompresi/i }));
    expect(screen.getByText(/100–120 kali per menit/i)).toBeInTheDocument();
    expect(screen.getByText(/targetkan kedalaman 5–6 cm/i)).toBeInTheDocument();
    expect(screen.getByText(/relaksasi dada secara sempurna/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /evaluasi setelah 5 siklus/i }));
    expect(screen.getByText(/posisi pemulihan/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /kapan CPR dihentikan/i }));
    expect(screen.getByText(/tenaga kesehatan mengambil alih/i)).toBeInTheDocument();
    expect(screen.getByText(/penolong kelelahan/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /gunakan AED/i }));
    expect(screen.getByText(/tidak ada yang menyentuh korban/i)).toBeInTheDocument();
    expect(screen.getByText(/ikuti instruksi shock/i)).toBeInTheDocument();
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
