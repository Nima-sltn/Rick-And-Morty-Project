import { describe, it, expect, beforeEach } from "vitest";
import { useAppStore } from "../shared/stores/useAppStore";

describe("useAppStore", () => {
  beforeEach(() => {
    useAppStore.setState({
      soundEnabled: true,
      filters: {},
      compareCharacterIds: [null, null],
      isCompareOpen: false,
      isCommandPaletteOpen: false,
      recentSearches: [],
      language: "en",
    });
  });

  it("toggles sound correctly", () => {
    expect(useAppStore.getState().soundEnabled).toBe(true);
    useAppStore.getState().toggleSound();
    expect(useAppStore.getState().soundEnabled).toBe(false);
  });

  it("manages active filters", () => {
    useAppStore.getState().setFilter("status", "Alive");
    expect(useAppStore.getState().filters.status).toBe("Alive");

    useAppStore.getState().resetFilters();
    expect(useAppStore.getState().filters).toEqual({});
  });

  it("manages comparison slots", () => {
    useAppStore.getState().setCompareSlot(0, 1);
    useAppStore.getState().setCompareSlot(1, 2);
    expect(useAppStore.getState().compareCharacterIds).toEqual([1, 2]);

    useAppStore.getState().clearComparison();
    expect(useAppStore.getState().compareCharacterIds).toEqual([null, null]);
  });

  it("adds and deduplicates recent searches", () => {
    useAppStore.getState().addRecentSearch("Rick");
    useAppStore.getState().addRecentSearch("Morty");
    useAppStore.getState().addRecentSearch("rick");

    const recent = useAppStore.getState().recentSearches;
    expect(recent).toEqual(["rick", "Morty"]);
  });
});
