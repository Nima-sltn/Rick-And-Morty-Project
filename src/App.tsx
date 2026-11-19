import React, { useState, useEffect, Suspense, useCallback } from "react";
import { Toaster } from "react-hot-toast";
import { ErrorBoundary } from "./shared/components/ErrorBoundary";
import { Layout, Container } from "./shared/components/Layout";
import { LoadingSpinner } from "./shared/components/LoadingSpinner";
import { CharacterList } from "./domains/characters/components/CharacterList";
import { CharacterDetail } from "./domains/characters/components/CharacterDetail";
import { useCharacters } from "./domains/characters/hooks/useCharacters";
import { useLocalStorage } from "./shared/hooks/useLocalStorage";
import { Character } from "./shared/types/api.types";
import { Navbar } from "./shared/components/Navbar";
import { FilterBar } from "./shared/components/FilterBar";
import { CommandPalette } from "./shared/components/CommandPalette";
import { CharacterCompareModal } from "./domains/characters/components/CharacterCompareModal";
import { useAppStore } from "./shared/stores/useAppStore";
import { sound } from "./shared/utils/sound.utils";
import { motion, AnimatePresence } from "framer-motion";
import "./index.css";

const App: React.FC = () => {
  // Read initial state from URL parameters for shareable URLs
  const getInitialUrlState = () => {
    if (typeof window === "undefined") return { q: "", p: 1 };
    const params = new URLSearchParams(window.location.search);
    return {
      q: params.get("search") || "",
      p: Math.max(1, parseInt(params.get("page") || "1", 10)),
    };
  };

  const initialUrlState = getInitialUrlState();
  const [searchQuery, setSearchQuery] = useState(initialUrlState.q);
  const [currentPage, setCurrentPage] = useState(initialUrlState.p);
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(null);
  const [showDetail, setShowDetail] = useState(false);

  const { filters, addRecentSearch } = useAppStore();

  const [favorites, setFavorites] = useLocalStorage<Character[]>(
    "rick-morty-favorites",
    [],
  );

  // Sync state to URL search parameters
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (searchQuery) params.set("search", searchQuery);
    if (currentPage > 1) params.set("page", currentPage.toString());
    if (filters.status) params.set("status", filters.status);
    if (filters.gender) params.set("gender", filters.gender);
    if (filters.species) params.set("species", filters.species);

    const queryString = params.toString();
    const newRelativePathQuery =
      window.location.pathname + (queryString ? `?${queryString}` : "");
    window.history.replaceState(null, "", newRelativePathQuery);
  }, [searchQuery, currentPage, filters]);

  // Global keyboard shortcuts (Escape to close detail drawer)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showDetail && !document.querySelector("dialog[open]")) {
        setShowDetail(false);
        setSelectedCharacterId(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showDetail]);

  const { data: charactersResponse, isLoading } = useCharacters({
    name: searchQuery || undefined,
    status: filters.status,
    gender: filters.gender,
    species: filters.species,
    page: currentPage,
  });

  const characters = charactersResponse?.results || [];
  const totalPages = charactersResponse?.info.pages || 1;

  const handleSelectCharacter = useCallback((id: number) => {
    setSelectedCharacterId(id);
    setShowDetail(true);
  }, []);

  const handleCloseDetail = useCallback(() => {
    setSelectedCharacterId(null);
    setShowDetail(false);
  }, []);

  const handleToggleFavorite = useCallback((character: Character) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.some((fav) => fav.id === character.id);
      if (isAlreadyFavorite) {
        return prev.filter((fav) => fav.id !== character.id);
      } else {
        return [...prev, character];
      }
    });
  }, [setFavorites]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    if (query.trim().length > 2) {
      addRecentSearch(query);
    }
  }, [addRecentSearch]);

  const favoriteIds = favorites.map((fav) => fav.id);

  const handlePrevPage = () => {
    sound.playBlipSound();
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    sound.playBlipSound();
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  return (
    <ErrorBoundary>
      <Layout>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            className: "dark:bg-gray-800 dark:text-white font-sans text-sm shadow-xl",
          }}
        />

        {/* Accessibility Skip-to-content */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary-600 focus:text-white focus:rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500">
          Skip to content
        </a>

        {/* Global Navigation */}
        <Navbar
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          favorites={favorites}
          onRemoveFavorite={(id) =>
            setFavorites((prev) => prev.filter((fav) => fav.id !== id))
          }
          resultsCount={characters.length}
        />

        {/* Multiverse Command Palette Modal */}
        <CommandPalette />

        {/* Character Comparison Modal */}
        <CharacterCompareModal />

        <main id="main-content" tabIndex={-1} className="focus:outline-none">
          <Container className="py-4 space-y-4">
            {/* Filter Bar */}
            <FilterBar />

            {/* Main Content Area */}
            <div className="flex gap-6 h-[calc(100vh-210px)] relative">
              <div
                className={`flex-1 overflow-hidden transition-all duration-300 flex flex-col ${
                  showDetail ? "lg:mr-80" : ""
                }`}>
                <Suspense
                  fallback={
                    <div className="flex items-center justify-center h-64">
                      <LoadingSpinner size="lg" />
                    </div>
                  }>
                  <CharacterList
                    characters={characters}
                    isLoading={isLoading}
                    selectedId={selectedCharacterId}
                    favorites={favoriteIds}
                    onSelectCharacter={handleSelectCharacter}
                    onToggleFavorite={handleToggleFavorite}
                    className="flex-1 overflow-y-auto pr-2"
                  />
                </Suspense>

                {/* Pagination Controls */}
                {totalPages > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center space-x-2 pt-4 flex-shrink-0">
                    <button
                      onClick={handlePrevPage}
                      disabled={currentPage === 1 || isLoading}
                      aria-label="Previous page"
                      className="px-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                      Previous
                    </button>

                    <span
                      className="px-4 py-2 text-sm text-gray-600 dark:text-gray-300 font-medium"
                      aria-current="page">
                      Page {currentPage} of {totalPages}
                    </span>

                    <button
                      onClick={handleNextPage}
                      disabled={currentPage === totalPages || isLoading}
                      aria-label="Next page"
                      className="px-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm">
                      Next
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Character Detail Drawer */}
              <AnimatePresence>
                {showDetail && (
                  <>
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={handleCloseDetail}
                      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                      aria-hidden="true"
                    />

                    <motion.div
                      initial={{ x: 300, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 300, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="fixed lg:absolute top-0 right-0 w-full lg:w-80 h-full bg-white dark:bg-gray-800 shadow-2xl z-50 lg:z-auto overflow-hidden border-l border-gray-200 dark:border-gray-700">
                      <Suspense
                        fallback={
                          <div className="flex items-center justify-center h-64">
                            <LoadingSpinner size="lg" />
                          </div>
                        }>
                        <CharacterDetail
                          characterId={selectedCharacterId}
                          isFavorite={
                            selectedCharacterId
                              ? favoriteIds.includes(selectedCharacterId)
                              : false
                          }
                          onClose={handleCloseDetail}
                          onToggleFavorite={handleToggleFavorite}
                          className="h-full"
                        />
                      </Suspense>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          </Container>
        </main>
      </Layout>
    </ErrorBoundary>
  );
};

export default App;
