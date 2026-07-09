import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WaveMapPage from "./page";

describe("WaveMapPage", () => {
  it("renders the Figma lead-placement drill", () => {
    render(<WaveMapPage />);

    expect(screen.getByText(/wavemap · simulasi penempatan lead/i)).toBeInTheDocument();
    expect(screen.getByText(/tempatkan:/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^ra$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /evaluasi penempatan/i })).toBeDisabled();
  });

  it("enables evaluation after placing a selected lead", async () => {
    const user = userEvent.setup();

    render(<WaveMapPage />);

    await user.click(screen.getByTestId("body-diagram"));

    expect(screen.getByRole("button", { name: /evaluasi penempatan/i })).toBeEnabled();
  });
});
