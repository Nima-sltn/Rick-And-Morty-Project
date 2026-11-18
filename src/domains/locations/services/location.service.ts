import { apiService } from "../../../shared/services/api.service";
import {
  Location,
  ApiResponse,
  LocationFilters,
} from "../../../shared/types/api.types";

/**
 * Service class for interacting with the Rick and Morty API location endpoints.
 */
export class LocationService {
  private readonly endpoint = "/location";

  async getLocations(
    filters: LocationFilters = {}
  ): Promise<ApiResponse<Location>> {
    const params = new URLSearchParams();

    if (filters.name) params.append("name", filters.name);
    if (filters.type) params.append("type", filters.type);
    if (filters.dimension) params.append("dimension", filters.dimension);
    if (filters.page) params.append("page", filters.page.toString());

    const queryString = params.toString();
    return apiService.get<ApiResponse<Location>>(
      queryString ? `${this.endpoint}?${queryString}` : this.endpoint
    );
  }

  async getLocation(id: number): Promise<Location> {
    return apiService.get<Location>(`${this.endpoint}/${id}`);
  }

  async getLocationsByIds(ids: number[]): Promise<Location[]> {
    if (ids.length === 0) return [];
    const idsString = ids.join(",");
    const result = await apiService.get<Location | Location[]>(
      `${this.endpoint}/${idsString}`
    );
    return Array.isArray(result) ? result : [result];
  }

  extractLocationId(url?: string): number | null {
    if (!url) return null;
    const match = /\/location\/(\d+)$/.exec(url);
    return match ? parseInt(match[1], 10) : null;
  }
}

export const locationService = new LocationService();
