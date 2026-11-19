import React from "react";
import { Modal } from "../../../shared/components/Modal";
import { useLocation } from "../hooks/useLocations";
import { LoadingSpinner } from "../../../shared/components/LoadingSpinner";
import { GlobeAmericasIcon, UserGroupIcon, SparklesIcon } from "@heroicons/react/24/outline";

interface LocationDetailModalProps {
  locationId: number | null;
  isOpen: boolean;
  onClose: () => void;
}

export const LocationDetailModal: React.FC<LocationDetailModalProps> = ({
  locationId,
  isOpen,
  onClose,
}) => {
  const { data: location, isLoading } = useLocation(locationId);

  let content: React.ReactNode;
  if (isLoading) {
    content = (
      <div className="flex items-center justify-center p-8">
        <LoadingSpinner size="lg" />
      </div>
    );
  } else if (location) {
    content = (
      <div className="space-y-4">
        <div className="flex items-center space-x-3 p-3 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
          <GlobeAmericasIcon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
          <div>
            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase font-semibold">
              Dimension
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {location.dimension || "Unknown Dimension"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 mb-1">
              <SparklesIcon className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase">Type</span>
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {location.type || "Unknown"}
            </p>
          </div>

          <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
            <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400 mb-1">
              <UserGroupIcon className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase">Residents</span>
            </div>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {location.residents.length} known residents
            </p>
          </div>
        </div>
      </div>
    );
  } else {
    content = (
      <p className="text-gray-500 dark:text-gray-400 py-4 text-center">
        No location details found.
      </p>
    );
  }

  return (
    <Modal open={isOpen} onClose={onClose} title={location?.name || "Location Details"} size="md">
      {content}
    </Modal>
  );
};
