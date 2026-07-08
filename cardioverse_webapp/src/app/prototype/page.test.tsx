import { render } from "@testing-library/react";
import PrototypeEntryPage from "./page";

describe("PrototypeEntryPage", () => {
  it("redirects to the login page instead of rendering the old role picker", () => {
    expect(() => render(<PrototypeEntryPage />)).toThrow();
  });
});
