import React from "react";
import { Modal } from "../../../shared/components/Modal";
import { useCharacter } from "../hooks/useCharacters";
import { LoadingSpinner } from "../../../shared/components/LoadingSpinner";
import { useAppStore } from "../../../shared/stores/useAppStore";
import { sound } from "../../../shared/utils/sound.utils";
import { SparklesIcon, ArrowsRightLeftIcon } from "@heroicons/react/24/outline";

export const CharacterCompareModal: React.FC = () => {
  const { isCompareOpen, setCompareOpen, compareCharacterIds, clearComparison } =
    useAppStore();

  const [idA, idB] = compareCharacterIds;
  const { data: charA, isLoading: loadingA } = useCharacter(idA);
  const { data: charB, isLoading: loadingB } = useCharacter(idB);

  const handleClose = () => {
    setCompareOpen(false);
  };

  const handleClear = () => {
    sound.playRemoveSound();
    clearComparison();
  };

  const sharedEpisodesCount =
    charA && charB
      ? charA.episode.filter((ep) => charB.episode.includes(ep)).length
      : 0;

  return (
    <Modal
      open={isCompareOpen}
      onClose={handleClose}
      title="Multiverse Character Comparison"
      size="xl">
      <div className="space-y-6">
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>Compare traits, origins, and episode overlaps across dimensions.</span>
          <button
            onClick={handleClear}
            className="px-3 py-1 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors">
            Clear Selection
          </button>
        </div>

        {loadingA || loadingB ? (
          <div className="flex items-center justify-center p-12">
            <LoadingSpinner size="lg" />
          </div>
        ) : !charA && !charB ? (
          <div className="text-center py-10 space-y-2">
            <ArrowsRightLeftIcon className="h-10 w-10 text-gray-400 mx-auto" />
            <p className="text-gray-600 dark:text-gray-300 font-medium">
              No characters selected for comparison yet.
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Click the compare icon ⚖️ on any character card to add them to this slot!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            {/* Center overlap badge */}
            {charA && charB && (
              <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex-col items-center justify-center p-3 rounded-full bg-primary-600 text-white shadow-lg border-4 border-white dark:border-gray-800">
                <SparklesIcon className="h-5 w-5" />
                <span className="text-[10px] font-bold">{sharedEpisodesCount} shared</span>
              </div>
            )}

            {/* Character 1 */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-4 bg-gray-50/50 dark:bg-gray-800/50">
              {charA ? (
                <>
                  <div className="flex items-center space-x-4">
                    <img
                      src={charA.image}
                      alt={charA.name}
                      className="w-16 h-16 rounded-xl object-cover ring-2 ring-primary-500"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">
                        {charA.name}
                      </h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        ID: #{charA.id}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 text-sm">
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Status</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charA.status}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Species</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charA.species}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Gender</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charA.gender}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Origin</span>
                      <span className="font-semibold text-gray-900 dark:text-white truncate max-w-[160px]">
                        {charA.origin.name}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-500">Episodes</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charA.episode.length} episodes
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  Select a character for Slot 1
                </div>
              )}
            </div>

            {/* Character 2 */}
            <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-4 bg-gray-50/50 dark:bg-gray-800/50">
              {charB ? (
                <>
                  <div className="flex items-center space-x-4">
                    <img
                      src={charB.image}
                      alt={charB.name}
                      className="w-16 h-16 rounded-xl object-cover ring-2 ring-primary-500"
                    />
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white text-lg">
                        {charB.name}
                      </h4>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        ID: #{charB.id}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 text-sm">
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Status</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charB.status}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Species</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charB.species}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Gender</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charB.gender}
                      </span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-gray-500">Origin</span>
                      <span className="font-semibold text-gray-900 dark:text-white truncate max-w-[160px]">
                        {charB.origin.name}
                      </span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-500">Episodes</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {charB.episode.length} episodes
                      </span>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-12 text-gray-400">
                  Select a second character for Slot 2
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
