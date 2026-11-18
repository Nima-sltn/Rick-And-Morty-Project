import { useQuery } from "@tanstack/react-query";
import { locationService } from "../services/location.service";
import { LocationFilters } from "../../../shared/types/api.types";

export const locationKeys = {
  all: ["locations"] as const,
  lists: () => [...locationKeys.all, "list"] as const,
  list: (filters: LocationFilters) =>
    [...locationKeys.lists(), filters] as const,
  details: () => [...locationKeys.all, "detail"] as const,
  detail: (id: number) => [...locationKeys.details(), id] as const,
};

/**
 * Hook for fetching paginated locations with filters
 */
export function useLocations(filters: LocationFilters = {}) {
  return useQuery({
    queryKey: locationKeys.list(filters),
    queryFn: () => locationService.getLocations(filters),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
}

/**
 * Hook for fetching a single location by ID
 */
export function useLocation(id: number | null) {
  return useQuery({
    queryKey: locationKeys.detail(id!),
    queryFn: () => locationService.getLocation(id!),
    enabled: !!id,
    staleTime: 10 * 60 * 1000,
  });
}
