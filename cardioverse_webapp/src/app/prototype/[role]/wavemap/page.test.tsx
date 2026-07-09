import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WaveMapPage from "./page";

describe("WaveMapPage", () => {
  it("renders the Figma lead-placement drill", () => {
    render(<WaveMapPage />);

    expect(screen.getByText(/wavemap · simulasi penempatan elektroda/i)).toBeInTheDocument();
    expect(screen.getByText(/tempatkan elektroda/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^ra$/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /evaluasi penempatan/i })).toBeDisabled();
  });

  it("enables evaluation after placing a selected lead", async () => {
    render(<WaveMapPage />);

    const diagram = screen.getByTestId("body-diagram");
    diagram.getBoundingClientRect = () =>
      ({
        left: 0,
        top: 0,
        width: 320,
        height: 500,
        right: 320,
        bottom: 500,
        x: 0,
        y: 0,
        toJSON: () => ({})
      }) as DOMRect;

    fireEvent.click(diagram, { clientX: 54, clientY: 270 });

    expect(screen.getByRole("button", { name: /evaluasi penempatan/i })).toBeEnabled();
  });

  it("evaluates the real clicked position and advances to the next electrode", async () => {
    const user = userEvent.setup();
    render(<WaveMapPage />);

    const diagram = screen.getByTestId("body-diagram");
    diagram.getBoundingClientRect = () =>
      ({
        left: 0,
        top: 0,
        width: 320,
        height: 500,
        right: 320,
        bottom: 500,
        x: 0,
        y: 0,
        toJSON: () => ({})
      }) as DOMRect;

    fireEvent.click(diagram, { clientX: 54, clientY: 270 });
    await user.click(screen.getByRole("button", { name: /evaluasi penempatan/i }));

    expect(screen.getByText("1/10")).toBeInTheDocument();
    expect(screen.getByText(/tempatkan elektroda LA/i)).toBeInTheDocument();
  });
});
