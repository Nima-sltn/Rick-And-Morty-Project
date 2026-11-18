import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, useTheme } from "../shared/providers/ThemeProvider";
import { describe, it, expect } from "vitest";

const TestConsumer = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme-value">{theme}</span>
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
};

describe("ThemeProvider", () => {
  it("provides default theme and allows toggling", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <TestConsumer />
      </ThemeProvider>
    );

    const themeSpan = screen.getByTestId("theme-value");
    expect(themeSpan.textContent).toBe("dark");

    const toggleButton = screen.getByRole("button", { name: /toggle/i });
    fireEvent.click(toggleButton);

    expect(themeSpan.textContent).toBe("light");
  });
});
