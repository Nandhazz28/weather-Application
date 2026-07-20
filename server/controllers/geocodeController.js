import { searchLocations, reverseGeocode } from "../services/geocode.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const searchLocation = asyncHandler(async (req, res) => {
  const { q } = req.query;
  const results = await searchLocations(q, 5);
  res.status(200).json({ success: true, data: results });
});

export const reverseGeocodeLocation = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;
  const location = await reverseGeocode(lat, lon);
  res.status(200).json({ success: true, data: location });
});

export default { searchLocation, reverseGeocodeLocation };