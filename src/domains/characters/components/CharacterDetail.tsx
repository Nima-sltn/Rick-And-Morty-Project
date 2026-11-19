import React, { useState, Suspense } from "react";
import { motion } from "framer-motion";
import {
  XMarkIcon,
  HeartIcon,
  MapPinIcon,
  CalendarIcon,
  FilmIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolidIcon } from "@heroicons/react/24/solid";
import { Character } from "../../../shared/types/api.types";
import { useCharacter } from "../hooks/useCharacters";
import { DetailSkeleton } from "../../../shared/components/Skeleton";
import { ErrorBoundary } from "../../../shared/components/ErrorBoundary";
import {
  formatDate,
  capitalizeWords,
} from "../../../shared/utils/format.utils";
import { EpisodeList } from "../../episodes/components/EpisodeList";
import { LocationDetailModal } from "../../locations/components/LocationDetailModal";
import { locationService } from "../../locations/services/location.service";
import { sound } from "../../../shared/utils/sound.utils";

export interface CharacterDetailProps {
  characterId: number | null;
  isFavorite?: boolean;
  onClose: () => void;
  onToggleFavorite?: (character: Character) => void;
  className?: string;
}

const statusColors = {
  Alive: "text-green-600 bg-green-100 dark:bg-green-900/30",
  Dead: "text-red-600 bg-red-100 dark:bg-red-900/30",
  unknown: "text-gray-600 bg-gray-100 dark:bg-gray-900/30",
};

const genderEmojis = {
  Male: "👨",
  Female: "👩",
  Genderless: "🤖",
  unknown: "❓",
};

export const CharacterDetail: React.FC<CharacterDetailProps> = ({
  characterId,
  isFavorite = false,
  onClose,
  onToggleFavorite,
  className = "",
}) => {
  const { data: character, isLoading, error } = useCharacter(characterId);
  const [selectedLocationId, setSelectedLocationId] = useState<number | null>(null);

  if (!characterId) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center p-6">
          <div className="text-6xl mb-4">🛸</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Select a Character
          </h3>
          <p className="text-gray-600 dark:text-gray-300 max-w-xs text-sm">
            Please select a character from the list to view their details and interdimensional history.
          </p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return <DetailSkeleton className={className} />;
  }

  if (error || !character) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center p-6">
          <div className="text-6xl mb-4">😵</div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Character Not Found
          </h3>
          <p className="text-gray-600 dark:text-gray-300 text-sm">
            Sorry, we couldn&apos;t load this character&apos;s details from the multiverse.
          </p>
        </div>
      </div>
    );
  }

  const handleToggleFavorite = () => {
    if (!isFavorite) {
      sound.playChimeSound();
    } else {
      sound.playRemoveSound();
    }
    onToggleFavorite?.(character);
  };

  const handleOpenOriginLocation = () => {
    const locId = locationService.extractLocationId(character.origin.url);
    if (locId) {
      sound.playBlipSound();
      setSelectedLocationId(locId);
    }
  };

  const handleOpenCurrentLocation = () => {
    const locId = locationService.extractLocationId(character.location.url);
    if (locId) {
      sound.playBlipSound();
      setSelectedLocationId(locId);
    }
  };

  return (
    <ErrorBoundary>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        transition={{ duration: 0.3 }}
        data-testid="character-detail"
        className={`bg-white dark:bg-gray-800 rounded-xl shadow-xl overflow-hidden h-full flex flex-col ${className}`}>
        {/* Header Bar */}
        <div className="relative p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span
              data-testid="character-detail-status"
              className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                statusColors[character.status]
              }`}>
              {character.status}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              #{character.id}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {onToggleFavorite && (
              <button
                onClick={handleToggleFavorite}
                data-testid="favorite-button"
                aria-label={
                  isFavorite
                    ? `Remove ${character.name} from favorites`
                    : `Add ${character.name} to favorites`
                }
                className={`p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                  isFavorite ? "text-red-500" : "text-gray-500 hover:text-red-500"
                }`}>
                {isFavorite ? (
                  <HeartSolidIcon className="h-5 w-5 text-red-500" />
                ) : (
                  <HeartIcon className="h-5 w-5" />
                )}
              </button>
            )}

            <button
              onClick={() => {
                sound.playBlipSound();
                onClose();
              }}
              data-testid="close-detail"
              aria-label="Close details"
              className="p-1.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col items-center text-center space-y-3">
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 }}
              src={character.image}
              alt={character.name}
              className="w-40 h-40 rounded-2xl shadow-lg object-cover ring-4 ring-primary-500/20"
            />
            <div>
              <h2
                data-testid="character-detail-name"
                className="text-2xl font-bold text-gray-900 dark:text-white">
                {character.name}
              </h2>
              <p
                data-testid="character-detail-species"
                className="text-sm text-gray-500 dark:text-gray-400">
                {character.species} {character.type ? `(${character.type})` : ""}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 w-full max-w-xs pt-1">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-2.5 rounded-xl text-center">
                <span className="text-[11px] uppercase font-semibold text-gray-500 dark:text-gray-400 block mb-0.5">
                  Gender
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white flex items-center justify-center gap-1">
                  <span>{genderEmojis[character.gender]}</span>
                  <span>{capitalizeWords(character.gender)}</span>
                </span>
              </div>
              <div className="bg-gray-50 dark:bg-gray-700/50 p-2.5 rounded-xl text-center">
                <span className="text-[11px] uppercase font-semibold text-gray-500 dark:text-gray-400 block mb-0.5">
                  Episodes
                </span>
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {character.episode.length} total
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {/* Origin Location with click modal */}
            <button
              type="button"
              disabled={!character.origin.url}
              onClick={handleOpenOriginLocation}
              className={`block w-full text-left p-3 rounded-xl border border-gray-100 dark:border-gray-700 transition-colors ${
                character.origin.url
                  ? "cursor-pointer hover:bg-primary-50/50 dark:hover:bg-primary-900/10"
                  : ""
              }`}>
              <span className="flex items-center justify-between mb-1">
                <span className="flex items-center space-x-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  <MapPinIcon className="h-4 w-4" />
                  <span>Origin</span>
                </span>
                {character.origin.url && (
                  <span className="text-[11px] text-primary-600 dark:text-primary-400 font-medium flex items-center gap-1">
                    <SparklesIcon className="h-3 w-3" />
                    <span>View Dimension</span>
                  </span>
                )}
              </span>
              <span className="block text-sm font-medium text-gray-900 dark:text-white break-words">
                {character.origin.name}
              </span>
            </button>

            {/* Current Location with click modal */}
            <button
              type="button"
              disabled={!character.location.url}
              onClick={handleOpenCurrentLocation}
              className={`block w-full text-left p-3 rounded-xl border border-gray-100 dark:border-gray-700 transition-colors ${
                character.location.url
                  ? "cursor-pointer hover:bg-primary-50/50 dark:hover:bg-primary-900/10"
                  : ""
              }`}>
              <span className="flex items-center justify-between mb-1">
                <span className="flex items-center space-x-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">
                  <MapPinIcon className="h-4 w-4" />
                  <span>Last Known Location</span>
                </span>
                {character.location.url && (
                  <span className="text-[11px] text-primary-600 dark:text-primary-400 font-medium flex items-center gap-1">
                    <SparklesIcon className="h-3 w-3" />
                    <span>View Dimension</span>
                  </span>
                )}
              </span>
              <span className="block text-sm font-medium text-gray-900 dark:text-white break-words">
                {character.location.name}
              </span>
            </button>

            {/* First Seen Date */}
            <div className="p-3 rounded-xl bg-gray-50 dark:bg-gray-700/30">
              <div className="flex items-center space-x-1.5 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase mb-1">
                <CalendarIcon className="h-4 w-4" />
                <span>First Recorded</span>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                {formatDate(character.created)}
              </p>
            </div>

            {/* Episodes List */}
            <div data-testid="character-episodes">
              <div className="flex items-center space-x-2 mb-3">
                <FilmIcon className="h-5 w-5 text-gray-500" />
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  Episode Appearances ({character.episode.length})
                </h3>
              </div>

              <Suspense
                fallback={
                  <div className="animate-pulse bg-gray-200 dark:bg-gray-700 h-24 rounded-lg" />
                }>
                <EpisodeList
                  episodeUrls={character.episode.slice(0, 10)}
                  compact
                />
              </Suspense>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Location Detail Modal */}
      <LocationDetailModal
        locationId={selectedLocationId}
        isOpen={selectedLocationId !== null}
        onClose={() => setSelectedLocationId(null)}
      />
    </ErrorBoundary>
  );
};

export const CharacterDetailWithSuspense: React.FC<CharacterDetailProps> = (
  props
) => (
  <Suspense fallback={<DetailSkeleton />}>
    <CharacterDetail {...props} />
  </Suspense>
);

export default CharacterDetail;
