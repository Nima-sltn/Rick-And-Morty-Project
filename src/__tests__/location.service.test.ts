import { describe, it, expect, vi } from "vitest";
import { locationService } from "../domains/locations/services/location.service";
import { apiService } from "../shared/services/api.service";

describe("LocationService", () => {
  it("extracts location ID from URL correctly", () => {
    expect(locationService.extractLocationId("https://rickandmortyapi.com/api/location/42")).toBe(42);
    expect(locationService.extractLocationId("https://rickandmortyapi.com/api/location/1")).toBe(1);
    expect(locationService.extractLocationId("")).toBeNull();
    expect(locationService.extractLocationId(undefined)).toBeNull();
  });

  it("fetches single location", async () => {
    const mockLocation = {
      id: 3,
      name: "Citadel of Ricks",
      type: "Space station",
      dimension: "unknown",
      residents: [],
      url: "https://rickandmortyapi.com/api/location/3",
      created: "2017-11-10T13:08:13.191Z",
    };

    vi.spyOn(apiService, "get").mockResolvedValueOnce(mockLocation);
    const loc = await locationService.getLocation(3);
    expect(loc.name).toBe("Citadel of Ricks");
  });
});
