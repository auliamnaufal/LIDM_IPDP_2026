import { render, screen } from "@testing-library/react";
import RoleDashboardPage from "./page";

describe("RoleDashboardPage", () => {
  it("renders the Figma student dashboard content", async () => {
    const page = await RoleDashboardPage({
      params: Promise.resolve({ role: "mahasiswa" })
    });

    const { container } = render(page);

    expect(screen.getByText(/selamat pagi/i)).toBeInTheDocument();
    expect(screen.getByText(/drill hari ini/i)).toBeInTheDocument();
    expect(screen.getByText(/akurasi minggu ini/i)).toBeInTheDocument();
    expect(screen.getByText(/insight pembelajaran/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /wavemap simulasi penempatan lead/i }),
    ).toHaveAttribute("href", "/prototype/mahasiswa/wavemap");
    expect(
      screen.getByRole("link", { name: /waveread interpretasi ritme ekg/i }),
    ).toHaveAttribute("href", "/prototype/mahasiswa/waveread");
    expect(container.querySelectorAll("[data-cardio-icon]").length).toBeGreaterThanOrEqual(10);
  });

  it("renders the Figma instructor dashboard content", async () => {
    const page = await RoleDashboardPage({
      params: Promise.resolve({ role: "instruktur" })
    });

    render(page);

    expect(screen.getByText(/kelas aktif/i)).toBeInTheDocument();
    expect(screen.getByText(/blok kardiovaskuler 2026/i)).toBeInTheDocument();
    expect(screen.getByText(/mulai sesi kelas/i)).toBeInTheDocument();
    expect(screen.getByText(/daftar mahasiswa/i)).toBeInTheDocument();
    expect(screen.getByText(/topik lemah kelas/i)).toBeInTheDocument();
  });
});
