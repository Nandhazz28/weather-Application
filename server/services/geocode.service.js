import { weatherApiClient } from "../config/weatherApi.js";
import { ApiError } from "../utils/apiError.js";

export const searchLocations = async (query, limit = 5) => {
  const { data } = await weatherApiClient.get("/geo/1.0/direct", {
    params: { q: query, limit },
  });

  if (!data || data.length === 0) {
    throw new ApiError(404, `No locations found for "${query}"`);
  }

  return data.map((place) => ({
    name: place.name,
    state: place.state || null,
    country: place.country,
    lat: place.lat,
    lon: place.lon,
  }));
};

export const reverseGeocode = async (lat, lon) => {
  const { data } = await weatherApiClient.get("/geo/1.0/reverse", {
    params: { lat, lon, limit: 1 },
  });

  if (!data || data.length === 0) {
    throw new ApiError(404, "No location found for the given coordinates");
  }

  const place = data[0];
  return {
    name: place.name,
    state: place.state || null,
    country: place.country,
    lat: place.lat,
    lon: place.lon,
  };
};

export default { searchLocations, reverseGeocode };