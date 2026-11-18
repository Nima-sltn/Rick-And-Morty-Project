import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Navbar } from "../shared/components/Navbar";
import { ThemeProvider } from "../shared/providers/ThemeProvider";
import { describe, it, expect, vi } from "vitest";
import { Character } from "../shared/types/api.types";

const dummyFavorites: Character[] = [
  {
    id: 1,
    name: "Rick Sanchez",
    status: "Alive",
    species: "Human",
    type: "",
    gender: "Male",
    origin: { name: "Earth (C-137)", url: "https://rickandmortyapi.com/api/location/1" },
    location: { name: "Citadel of Ricks", url: "https://rickandmortyapi.com/api/location/3" },
    image: "https://rickandmortyapi.com/api/character/avatar/1.jpeg",
    episode: ["https://rickandmortyapi.com/api/episode/1"],
    url: "https://rickandmortyapi.com/api/character/1",
    created: "2017-11-04T18:48:46.250Z",
  },
];

describe("Navbar Component", () => {
  it("renders brand, search input, and results count", () => {
    const onSearchChange = vi.fn();
    render(
      <ThemeProvider>
        <Navbar
          searchQuery="Rick"
          onSearchChange={onSearchChange}
          favorites={[]}
          onRemoveFavorite={vi.fn()}
          resultsCount={42}
        />
      </ThemeProvider>
    );

    expect(screen.getByText("Rick & Morty")).toBeInTheDocument();
    expect(screen.getByDisplayValue("Rick")).toBeInTheDocument();
    expect(screen.getByText(/42 characters found/i)).toBeInTheDocument();
  });

  it("calls onSearchChange when typing in the search bar", async () => {
    const onSearchChange = vi.fn();
    render(
      <ThemeProvider>
        <Navbar
          searchQuery=""
          onSearchChange={onSearchChange}
          favorites={[]}
          onRemoveFavorite={vi.fn()}
          resultsCount={0}
        />
      </ThemeProvider>
    );

    const input = screen.getByPlaceholderText(/search characters/i);
    fireEvent.change(input, { target: { value: "Morty" } });

    await waitFor(
      () => {
        expect(onSearchChange).toHaveBeenCalledWith("Morty");
      },
      { timeout: 1000 }
    );
  });

  it("renders favorite count and opens favorites modal on click", () => {
    render(
      <ThemeProvider>
        <Navbar
          searchQuery=""
          onSearchChange={vi.fn()}
          favorites={dummyFavorites}
          onRemoveFavorite={vi.fn()}
          resultsCount={1}
        />
      </ThemeProvider>
    );

    const countBadges = screen.getAllByText("1");
    expect(countBadges.length).toBeGreaterThan(0);

    const favButtons = screen.getAllByRole("button", { name: /show favorites/i });
    fireEvent.click(favButtons[0]);

    expect(screen.getByText(/Favorites \(1\)/i)).toBeInTheDocument();
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
  });
});
