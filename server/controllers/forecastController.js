import { getForecast } from "../services/forecast.service.js";
import { searchLocations } from "../services/geocode.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

// GET /api/forecast?lat=&lon=&units=   OR   ?city=&units=
export const getForecastData = asyncHandler(async (req, res) => {
  const { lat, lon, city, units = "metric" } = req.query;

  let coords = { lat, lon };

  if (!lat || !lon) {
    if (!city) throw new ApiError(400, "Provide either lat & lon, or a city name");
    const [match] = await searchLocations(city, 1);
    coords = { lat: match.lat, lon: match.lon };
  }

  const forecast = await getForecast(coords.lat, coords.lon, units);
  res.status(200).json({ success: true, data: forecast });
});

export default { getForecastData };