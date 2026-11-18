import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartIcon,
  SunIcon,
  MoonIcon,
  TrashIcon,
  Bars3Icon,
  XMarkIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  ArrowsRightLeftIcon,
  CommandLineIcon,
  ArrowDownTrayIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { SearchBar } from "./SearchBar";
import { useTheme } from "../providers/ThemeProvider";
import { Character } from "../types/api.types";
import { Modal } from "./Modal";
import { useAppStore } from "../stores/useAppStore";
import { sound } from "../utils/sound.utils";
import { useI18n } from "../hooks/useI18n";
import toast from "react-hot-toast";

export interface NavbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  favorites: Character[];
  onRemoveFavorite: (id: number) => void;
  resultsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  searchQuery,
  onSearchChange,
  favorites,
  onRemoveFavorite,
  resultsCount,
}) => {
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useI18n();
  const [showFavorites, setShowFavorites] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const {
    soundEnabled,
    toggleSound,
    setCompareOpen,
    compareCharacterIds,
    setCommandPaletteOpen,
  } = useAppStore();

  const activeCompareCount = compareCharacterIds.filter((id) => id !== null).length;

  const handleExportSquad = () => {
    sound.playChimeSound();
    const dataStr =
      "data:text/json;charset=utf-8," +
      encodeURIComponent(JSON.stringify(favorites, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `rick-morty-squad-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    toast.success("Squad exported to JSON!");
  };

  const handleCopySquad = () => {
    sound.playChimeSound();
    navigator.clipboard?.writeText(JSON.stringify(favorites, null, 2));
    toast.success(t("squadCopied"));
  };

  const handleRemoveFavorite = (id: number) => {
    sound.playRemoveSound();
    onRemoveFavorite(id);
  };

  return (
    <>
      <header className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md sticky top-0 z-40 border-b border-gray-200 dark:border-gray-700 shadow-sm transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-2.5 flex-shrink-0 cursor-pointer"
              onClick={() => sound.playPortalSound()}
              title="Click for interdimensional portal sound!">
              <span className="text-2xl animate-pulse" aria-hidden="true">
                🛸
              </span>
              <div className="flex flex-col">
                <span className="text-lg font-black tracking-tight bg-gradient-to-r from-green-500 via-emerald-600 to-teal-500 bg-clip-text text-transparent">
                  Rick & Morty
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 -mt-1 hidden sm:inline">
                  Multiverse Explorer
                </span>
              </div>
            </motion.div>

            {/* Center: Search & live counter */}
            <div className="hidden md:flex items-center space-x-3 flex-1 max-w-xl mx-4">
              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                placeholder={t("searchPlaceholder")}
                className="flex-1"
              />

              <div
                className="text-xs text-gray-500 dark:text-gray-400 whitespace-nowrap px-2.5 py-1 bg-gray-100 dark:bg-gray-700/60 rounded-lg font-medium"
                aria-live="polite">
                {resultsCount} {t("foundCharacters")}
              </div>
            </div>

            {/* Desktop Action Icons */}
            <div className="hidden md:flex items-center space-x-1 sm:space-x-2">
              {/* Command Palette Trigger */}
              <button
                onClick={() => {
                  sound.playBlipSound();
                  setCommandPaletteOpen(true);
                }}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
                title="Open Command Palette (Ctrl+K)"
                aria-label="Open command palette">
                <CommandLineIcon className="h-5 w-5" />
              </button>

              {/* Compare Mode */}
              <button
                onClick={() => {
                  sound.playBlipSound();
                  setCompareOpen(true);
                }}
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
                title={t("compareCharacters")}
                aria-label={t("compareCharacters")}>
                <ArrowsRightLeftIcon className="h-5 w-5" />
                {activeCompareCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {activeCompareCount}
                  </span>
                )}
              </button>

              {/* Sound FX Toggle */}
              <button
                onClick={() => {
                  toggleSound();
                  if (!soundEnabled) sound.playChimeSound();
                }}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors"
                title={soundEnabled ? t("soundOn") : t("soundOff")}
                aria-label={soundEnabled ? t("soundOn") : t("soundOff")}>
                {soundEnabled ? (
                  <SpeakerWaveIcon className="h-5 w-5 text-emerald-500" />
                ) : (
                  <SpeakerXMarkIcon className="h-5 w-5 text-gray-400" />
                )}
              </button>

              {/* Language Switcher */}
              <button
                onClick={() => {
                  sound.playBlipSound();
                  setLanguage(language === "en" ? "es" : "en");
                }}
                className="px-2 py-1 text-xs font-bold uppercase rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                title="Change language / Cambiar idioma">
                {language}
              </button>

              {/* Theme Toggle */}
              <button
                onClick={() => {
                  sound.playBlipSound();
                  toggleTheme();
                }}
                aria-label={t("toggleTheme")}
                className="p-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                {theme === "dark" ? (
                  <SunIcon className="h-5 w-5 text-amber-400" />
                ) : (
                  <MoonIcon className="h-5 w-5 text-gray-600" />
                )}
              </button>

              {/* Favorites Button */}
              <button
                onClick={() => {
                  sound.playChimeSound();
                  setShowFavorites(true);
                }}
                data-testid="favorites-button"
                aria-label="Show favorites"
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors">
                {favorites.length > 0 ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                {favorites.length > 0 && (
                  <span
                    data-testid="favorites-count"
                    className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center animate-pulse">
                    {favorites.length}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex md:hidden items-center space-x-1">
              <button
                onClick={() => {
                  sound.playChimeSound();
                  setShowFavorites(true);
                }}
                className="relative p-2 text-gray-600 dark:text-gray-300"
                aria-label="Favorites">
                {favorites.length > 0 ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-gray-600 dark:text-gray-300"
                aria-label="Open navigation menu">
                {isMobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile search bar and menu drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden px-4 pb-4 pt-2 border-t border-gray-200 dark:border-gray-700 space-y-3">
              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                placeholder={t("searchPlaceholder")}
                className="w-full"
              />

              <div className="flex items-center justify-around py-2 border-t border-gray-100 dark:border-gray-700">
                <button
                  onClick={() => {
                    sound.playBlipSound();
                    setCommandPaletteOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-1 text-xs text-gray-600 dark:text-gray-300">
                  <CommandLineIcon className="h-4 w-4" />
                  <span>Actions</span>
                </button>

                <button
                  onClick={() => {
                    sound.playBlipSound();
                    setCompareOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center space-x-1 text-xs text-gray-600 dark:text-gray-300">
                  <ArrowsRightLeftIcon className="h-4 w-4" />
                  <span>Compare</span>
                </button>

                <button
                  onClick={() => {
                    toggleSound();
                    if (!soundEnabled) sound.playChimeSound();
                  }}
                  className="flex items-center space-x-1 text-xs text-gray-600 dark:text-gray-300">
                  {soundEnabled ? (
                    <SpeakerWaveIcon className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <SpeakerXMarkIcon className="h-4 w-4" />
                  )}
                  <span>Audio</span>
                </button>

                <button
                  onClick={() => {
                    sound.playBlipSound();
                    setLanguage(language === "en" ? "es" : "en");
                  }}
                  className="text-xs font-bold text-gray-600 dark:text-gray-300">
                  {language.toUpperCase()}
                </button>

                <button
                  onClick={() => {
                    sound.playBlipSound();
                    toggleTheme();
                  }}
                  className="flex items-center space-x-1 text-xs text-gray-600 dark:text-gray-300">
                  {theme === "dark" ? (
                    <SunIcon className="h-4 w-4 text-amber-400" />
                  ) : (
                    <MoonIcon className="h-4 w-4" />
                  )}
                  <span>Theme</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Favorites Squad Modal with Export/Copy capabilities */}
      <Modal
        open={showFavorites}
        onClose={() => setShowFavorites(false)}
        title={`${t("favorites")} (${favorites.length})`}
        size="lg">
        <div data-testid="favorites-modal" className="space-y-4">
          {favorites.length === 0 ? (
            <div className="text-center py-8 text-gray-500 dark:text-gray-400 space-y-2">
              <HeartIcon className="h-10 w-10 mx-auto text-gray-300 dark:text-gray-600" />
              <p>{t("noFavorites")}</p>
            </div>
          ) : (
            <>
              {/* Squad Actions bar */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-100 dark:border-gray-700">
                <span className="text-xs font-medium text-gray-500">
                  Multiverse Squad Roster
                </span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleCopySquad}
                    className="flex items-center space-x-1 px-2.5 py-1 text-xs rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    title="Copy squad data to clipboard">
                    <ClipboardDocumentCheckIcon className="h-3.5 w-3.5" />
                    <span>Copy</span>
                  </button>
                  <button
                    onClick={handleExportSquad}
                    className="flex items-center space-x-1 px-2.5 py-1 text-xs rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
                    title="Download squad as JSON">
                    <ArrowDownTrayIcon className="h-3.5 w-3.5" />
                    <span>{t("exportSquad")}</span>
                  </button>
                </div>
              </div>

              {/* Favorites list */}
              <div className="max-h-96 overflow-y-auto space-y-2 pr-1">
                {favorites.map((character) => (
                  <div
                    key={character.id}
                    data-testid="favorite-item"
                    className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <div className="flex items-center space-x-3">
                      <img
                        src={character.image}
                        alt={character.name}
                        className="w-11 h-11 rounded-lg object-cover ring-1 ring-gray-200 dark:ring-gray-600"
                      />
                      <div>
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                          {character.name}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {character.species} • {character.status}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveFavorite(character.id)}
                      className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      aria-label={`Remove ${character.name} from favorites`}>
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </Modal>
    </>
  );
};
