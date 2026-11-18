import { render, screen, fireEvent } from "@testing-library/react";
import { CharacterList } from "../domains/characters/components/CharacterList";
import { describe, it, expect, vi } from "vitest";
import { Character } from "../shared/types/api.types";

const dummyCharacters: Character[] = [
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
  {
    id: 2,
    name: "Morty Smith",
    status: "Alive",
    species: "Human",
    type: "",
    gender: "Male",
    origin: { name: "Earth (C-137)", url: "https://rickandmortyapi.com/api/location/1" },
    location: { name: "Citadel of Ricks", url: "https://rickandmortyapi.com/api/location/3" },
    image: "https://rickandmortyapi.com/api/character/avatar/2.jpeg",
    episode: ["https://rickandmortyapi.com/api/episode/1"],
    url: "https://rickandmortyapi.com/api/character/2",
    created: "2017-11-04T18:50:21.651Z",
  },
];

describe("CharacterList Component", () => {
  it("renders characters and handles selection", () => {
    const handleSelectCharacter = vi.fn();
    render(
      <CharacterList
        selectedId={null}
        characters={dummyCharacters}
        isLoading={false}
        onSelectCharacter={handleSelectCharacter}
      />
    );
    expect(screen.getByText("Rick Sanchez")).toBeInTheDocument();
    expect(screen.getByText("Morty Smith")).toBeInTheDocument();

    const rickCard = screen.getByRole("button", { name: /character card for rick sanchez/i });
    fireEvent.click(rickCard);
    expect(handleSelectCharacter).toHaveBeenCalledWith(1);
  });
});
