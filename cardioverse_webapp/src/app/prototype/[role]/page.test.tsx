import { render, screen } from "@testing-library/react";
import RoleDashboardPage from "./page";

describe("RoleDashboardPage", () => {
  it("renders the student combined hero and daily drill", async () => {
    const page = await RoleDashboardPage({
      params: Promise.resolve({ role: "mahasiswa" })
    });

    render(page);

    expect(screen.getByText(/latihan hari ini/i)).toBeInTheDocument();
    expect(screen.getByText(/streak/i)).toBeInTheDocument();
    expect(screen.getByText(/aktivitas terbaru/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /buka wavemap/i }),
    ).toHaveAttribute("href", "/prototype/mahasiswa/wavemap");
    expect(
      screen.getByRole("link", { name: /buka waveread/i }),
    ).toHaveAttribute("href", "/prototype/mahasiswa/waveread");
  });
});
