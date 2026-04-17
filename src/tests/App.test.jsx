import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "../App";

describe("AuraMart App", () => {
  it("renders app title", () => {
    render(<App />);
    const title = screen.getByText(/AuraMart/i);
    expect(title).toBeDefined();
  });

  it("add button exists", () => {
    render(<App />);
    const buttons = screen.getAllByText(/Add/i);
    expect(buttons.length).toBeGreaterThan(0);
  });
});