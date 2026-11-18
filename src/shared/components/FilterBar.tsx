import React from "react";
import { useAppStore } from "../stores/useAppStore";
import { CharacterGender, CharacterStatus } from "../types/api.types";
import { sound } from "../utils/sound.utils";
import { useI18n } from "../hooks/useI18n";
import { AdjustmentsHorizontalIcon, XMarkIcon } from "@heroicons/react/24/outline";

export const FilterBar: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { filters, setFilter, resetFilters } = useAppStore();
  const { t } = useI18n();

  const statuses: { label: string; value: CharacterStatus | undefined }[] = [
    { label: t("all"), value: undefined },
    { label: t("alive"), value: "Alive" },
    { label: t("dead"), value: "Dead" },
    { label: t("unknown"), value: "unknown" },
  ];

  const genders: { label: string; value: CharacterGender | undefined }[] = [
    { label: t("all"), value: undefined },
    { label: t("female"), value: "Female" },
    { label: t("male"), value: "Male" },
    { label: t("genderless"), value: "Genderless" },
    { label: t("unknown"), value: "unknown" },
  ];

  const handleStatusChange = (status: CharacterStatus | undefined) => {
    sound.playBlipSound();
    setFilter("status", status);
  };

  const handleGenderChange = (gender: CharacterGender | undefined) => {
    sound.playBlipSound();
    setFilter("gender", gender);
  };

  const hasActiveFilters = Boolean(filters.status || filters.gender || filters.species);

  return (
    <div
      className={`flex flex-wrap items-center gap-3 py-2 px-3 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-xl border border-gray-200/80 dark:border-gray-700/80 shadow-sm ${className}`}
      role="region"
      aria-label="Filter characters">
      <div className="flex items-center space-x-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
        <AdjustmentsHorizontalIcon className="h-4 w-4" />
        <span>Filters:</span>
      </div>

      {/* Status pills */}
      <div className="flex items-center space-x-1" role="group" aria-label="Filter by status">
        {statuses.map(({ label, value }) => {
          const isActive = filters.status === value;
          return (
            <button
              key={label}
              onClick={() => handleStatusChange(value)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                isActive
                  ? "bg-primary-600 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
              aria-pressed={isActive}>
              {label}
            </button>
          );
        })}
      </div>

      <div className="h-4 w-[1px] bg-gray-300 dark:bg-gray-600 hidden sm:block" />

      {/* Gender pills */}
      <div className="flex items-center space-x-1" role="group" aria-label="Filter by gender">
        {genders.map(({ label, value }) => {
          const isActive = filters.gender === value;
          return (
            <button
              key={label}
              onClick={() => handleGenderChange(value)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium transition-all ${
                isActive
                  ? "bg-primary-600 text-white shadow-sm"
                  : "bg-gray-100 dark:bg-gray-700/60 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
              aria-pressed={isActive}>
              {label}
            </button>
          );
        })}
      </div>

      {/* Species input */}
      <input
        type="text"
        placeholder="Species (e.g. Alien)..."
        value={filters.species || ""}
        onChange={(e) => setFilter("species", e.target.value)}
        className="px-2.5 py-1 text-xs rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-primary-500 w-32"
        aria-label="Filter by species"
      />

      {/* Reset button */}
      {hasActiveFilters && (
        <button
          onClick={() => {
            sound.playRemoveSound();
            resetFilters();
          }}
          className="flex items-center space-x-1 px-2 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors ml-auto"
          aria-label={t("resetFilters")}>
          <XMarkIcon className="h-3.5 w-3.5" />
          <span>{t("resetFilters")}</span>
        </button>
      )}
    </div>
  );
};
