import { renderHook, waitFor } from "@testing-library/react";
import { useCharacters } from "../domains/characters/hooks/useCharacters";
import { characterService } from "../domains/characters/services/character.service";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React from "react";

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

describe("useCharacters hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("fetches characters and updates query state on success", async () => {
    const mockResponse = {
      info: { count: 2, pages: 1, next: null, prev: null },
      results: [
        {
          id: 1,
          name: "Rick Sanchez",
          status: "Alive" as const,
          species: "Human",
          type: "",
          gender: "Male" as const,
          origin: { name: "Earth", url: "" },
          location: { name: "Earth", url: "" },
          image: "rick.png",
          episode: [],
          url: "",
          created: "2017-11-04T18:48:46.250Z",
        },
      ],
    };

    vi.spyOn(characterService, "getCharacters").mockResolvedValueOnce(mockResponse);

    const { result } = renderHook(() => useCharacters({ name: "Rick", page: 1 }), {
      wrapper: createWrapper(),
    });

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
      expect(result.current.data?.results).toHaveLength(1);
      expect(result.current.data?.results[0].name).toBe("Rick Sanchez");
    });
  });
});
