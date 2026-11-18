import { render, screen } from "@testing-library/react";
import { CharacterDetail } from "../domains/characters/components/CharacterDetail";
import { describe, it, expect, vi } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "../shared/providers/ThemeProvider";

const renderWithProviders = (ui: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{ui}</ThemeProvider>
    </QueryClientProvider>
  );
};

describe("CharacterDetail Component", () => {
  it("renders a prompt when no character is selected", () => {
    renderWithProviders(
      <CharacterDetail
        characterId={null}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText(/please select a character/i)).toBeInTheDocument();
  });
});
