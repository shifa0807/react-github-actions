
import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";
import "@testing-library/jest-dom/vitest";
import App from "./App";

afterEach(() => {
  cleanup();
});

test("renders React With GitHub Actions heading", () => {
  render(<App />);

  const heading = screen.getByRole("heading", {
    level: 1,
    name: /react with github actions/i,
  });

  expect(heading).toBeInTheDocument();
});
