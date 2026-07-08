import { render, screen } from "@testing-library/react";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the login form instead of the old landing hero", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", { name: /masuk ke cardioverse/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/kata sandi/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /masuk/i })).toBeInTheDocument();
  });

  it("renders a premium login intro panel with quick demo access copy", () => {
    render(<HomePage />);

    expect(
      screen.getByText(/cardiac emergency learning system/i),
    ).toBeInTheDocument();
    expect(screen.getByText(/akses demo cepat/i)).toBeInTheDocument();
  });
});
