import { getCurrentWeather } from "../services/weather.service.js";
import { searchLocations } from "../services/geocode.service.js";
import { SearchHistory } from "../models/SearchHistory.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

// GET /api/weather/current?lat=&lon=&units=   OR   ?city=&units=
export const getWeather = asyncHandler(async (req, res) => {
  const { lat, lon, city, units = "metric" } = req.query;

  let coords = { lat, lon };
  let resolvedCity = null;

  if (!lat || !lon) {
    if (!city) throw new ApiError(400, "Provide either lat & lon, or a city name");
    const [match] = await searchLocations(city, 1);
    coords = { lat: match.lat, lon: match.lon };
    resolvedCity = match;
  }

  const weather = await getCurrentWeather(coords.lat, coords.lon, units);

  // Log search history for authenticated users (fire-and-forget, non-blocking for the response)
  if (req.user) {
    SearchHistory.create({
      user: req.user._id,
      cityName: resolvedCity?.name || weather.cityName,
      country: resolvedCity?.country || weather.country,
      lat: weather.lat,
      lon: weather.lon,
    }).catch((err) => console.error("Failed to save search history:", err.message));
  }

  res.status(200).json({ success: true, data: weather });
});

export default { getWeather };