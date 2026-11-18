import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "../stores/useAppStore";
import { useTheme } from "../providers/ThemeProvider";
import { sound } from "../utils/sound.utils";
import {
  MagnifyingGlassIcon,
  SunIcon,
  MoonIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
  ArrowsRightLeftIcon,
  SparklesIcon,
  LanguageIcon,
} from "@heroicons/react/24/outline";

export const CommandPalette: React.FC = () => {
  const {
    isCommandPaletteOpen,
    setCommandPaletteOpen,
    soundEnabled,
    toggleSound,
    setCompareOpen,
    setFilter,
    resetFilters,
    language,
    setLanguage,
  } = useAppStore();

  const { theme, toggleTheme } = useTheme();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Keyboard shortcut listener: Ctrl+K or Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        sound.playBlipSound();
        setCommandPaletteOpen(!isCommandPaletteOpen);
      } else if (e.key === "Escape" && isCommandPaletteOpen) {
        setCommandPaletteOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCommandPaletteOpen, setCommandPaletteOpen]);

  const actions = [
    {
      id: "theme",
      label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
      icon: theme === "dark" ? SunIcon : MoonIcon,
      perform: () => {
        toggleTheme();
        sound.playBlipSound();
      },
    },
    {
      id: "sound",
      label: soundEnabled ? "Mute Sound Effects" : "Unmute Sound Effects",
      icon: soundEnabled ? SpeakerXMarkIcon : SpeakerWaveIcon,
      perform: () => {
        toggleSound();
        if (!soundEnabled) sound.playChimeSound();
      },
    },
    {
      id: "portal",
      label: "Trigger Interdimensional Portal Whoosh",
      icon: SparklesIcon,
      perform: () => {
        sound.playPortalSound();
      },
    },
    {
      id: "compare",
      label: "Open Multiverse Character Comparison",
      icon: ArrowsRightLeftIcon,
      perform: () => {
        setCompareOpen(true);
        sound.playBlipSound();
      },
    },
    {
      id: "filter-alive",
      label: "Filter: Show Alive Characters",
      icon: SparklesIcon,
      perform: () => {
        setFilter("status", "Alive");
        sound.playBlipSound();
      },
    },
    {
      id: "filter-dead",
      label: "Filter: Show Dead Characters",
      icon: SparklesIcon,
      perform: () => {
        setFilter("status", "Dead");
        sound.playBlipSound();
      },
    },
    {
      id: "filter-reset",
      label: "Reset All Active Filters",
      icon: SparklesIcon,
      perform: () => {
        resetFilters();
        sound.playRemoveSound();
      },
    },
    {
      id: "language",
      label: `Switch Language to ${language === "en" ? "Español" : "English"}`,
      icon: LanguageIcon,
      perform: () => {
        setLanguage(language === "en" ? "es" : "en");
        sound.playBlipSound();
      },
    },
  ];

  const filteredActions = actions.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (perform: () => void) => {
    perform();
    setCommandPaletteOpen(false);
    setQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredActions.length || 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + filteredActions.length) % (filteredActions.length || 1)
      );
    } else if (e.key === "Enter" && filteredActions[selectedIndex]) {
      e.preventDefault();
      handleSelect(filteredActions[selectedIndex].perform);
    }
  };

  return (
    <AnimatePresence>
      {isCommandPaletteOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setCommandPaletteOpen(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-lg bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette">
            <div className="flex items-center px-4 border-b border-gray-200 dark:border-gray-700">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search actions..."
                autoFocus
                className="w-full py-4 bg-transparent text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none text-sm"
              />
              <kbd className="hidden sm:inline-block px-2 py-0.5 text-[11px] font-mono bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 rounded">
                ESC
              </kbd>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filteredActions.length === 0 ? (
                <div className="p-6 text-center text-sm text-gray-400">
                  No commands matching &quot;{query}&quot;
                </div>
              ) : (
                filteredActions.map((action, idx) => {
                  const Icon = action.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={action.id}
                      onClick={() => handleSelect(action.perform)}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 font-medium"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      }`}
                      role="option"
                      aria-selected={isSelected}>
                      <Icon className="h-5 w-5 flex-shrink-0" />
                      <span>{action.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
