import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HomePage from "./page";

describe("HomePage", () => {
  it("renders the Figma mobile login shell", () => {
    render(<HomePage />);

    expect(screen.getAllByText(/cardioverse/i)[0]).toBeInTheDocument();
    expect(screen.getAllByAltText(/cardioverse logo/i)[0]).toHaveAttribute(
      "src",
      "/brand/cardioverse-logo.png",
    );
    expect(
      screen.getByText(/platform latihan klinis adaptif/i),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/kata sandi/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /masuk/i })).toBeInTheDocument();
    expect(screen.getByText(/akses demonstrasi/i)).toBeInTheDocument();
  });

  it("fills demo student credentials from the mobile demo action", async () => {
    const user = userEvent.setup();

    render(<HomePage />);

    await user.click(screen.getByRole("button", { name: /mahasiswa/i }));

    expect(screen.getByLabelText(/email/i)).toHaveValue("mahasiswa@cardioverse.id");
    expect(screen.getByLabelText(/kata sandi/i)).toHaveValue("cardio123");
  });
});
