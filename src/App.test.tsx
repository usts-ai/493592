import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le dashboard FormaLMS", () => {
  render(<App />);
  const brand = screen.getAllByText(/Forma/i);
  expect(brand.length).toBeGreaterThan(0);
});
