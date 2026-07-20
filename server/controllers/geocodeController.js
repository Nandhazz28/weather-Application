import { searchLocations, reverseGeocode } from "../services/geocode.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// GET /api/location/search?q=city_name
export const searchLocation = asyncHandler(async (req, res) => {
  const { q } = req.query;
  const results = await searchLocations(q, 5);
  res.status(200).json({ success: true, data: results });
});

// GET /api/location/reverse?lat=&lon=
export const reverseGeocodeLocation = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;
  const location = await reverseGeocode(lat, lon);
  res.status(200).json({ success: true, data: location });
});

export default { searchLocation, reverseGeocodeLocation };