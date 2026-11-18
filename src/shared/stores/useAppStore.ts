import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CharacterGender, CharacterStatus } from "../types/api.types";

export interface ActiveFilters {
  status?: CharacterStatus;
  gender?: CharacterGender;
  species?: string;
}

export type SupportedLanguage = "en" | "es";

interface AppState {
  // Audio state
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;

  // Filter state
  filters: ActiveFilters;
  setFilter: <K extends keyof ActiveFilters>(key: K, value: ActiveFilters[K]) => void;
  resetFilters: () => void;

  // Multiverse Character Comparison ("Multiverse Matcher")
  isCompareOpen: boolean;
  compareCharacterIds: [number | null, number | null];
  setCompareOpen: (open: boolean) => void;
  setCompareSlot: (slot: 0 | 1, id: number | null) => void;
  clearComparison: () => void;

  // Command Palette
  isCommandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;

  // Recent searches
  recentSearches: string[];
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;

  // Internationalization
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Audio
      soundEnabled: true,
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setSoundEnabled: (soundEnabled) => set({ soundEnabled }),

      // Filters
      filters: {},
      setFilter: (key, value) =>
        set((state) => ({
          filters: {
            ...state.filters,
            [key]: value || undefined,
          },
        })),
      resetFilters: () => set({ filters: {} }),

      // Multiverse Comparison
      isCompareOpen: false,
      compareCharacterIds: [null, null],
      setCompareOpen: (isCompareOpen) => set({ isCompareOpen }),
      setCompareSlot: (slot, id) =>
        set((state) => {
          const next: [number | null, number | null] = [...state.compareCharacterIds];
          next[slot] = id;
          return { compareCharacterIds: next };
        }),
      clearComparison: () => set({ compareCharacterIds: [null, null] }),

      // Command Palette
      isCommandPaletteOpen: false,
      setCommandPaletteOpen: (isCommandPaletteOpen) => set({ isCommandPaletteOpen }),

      // Recent Searches
      recentSearches: [],
      addRecentSearch: (query) => {
        const trimmed = query.trim();
        if (!trimmed) return;
        set((state) => {
          const filtered = state.recentSearches.filter(
            (s) => s.toLowerCase() !== trimmed.toLowerCase()
          );
          return { recentSearches: [trimmed, ...filtered].slice(0, 8) };
        });
      },
      clearRecentSearches: () => set({ recentSearches: [] }),

      // Language
      language: "en",
      setLanguage: (language) => set({ language }),
    }),
    {
      name: "rick-morty-app-state",
      partialize: (state) => ({
        soundEnabled: state.soundEnabled,
        recentSearches: state.recentSearches,
        language: state.language,
      }),
    }
  )
);
