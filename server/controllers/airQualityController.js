import { getAirQuality } from "../services/weather.service.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getAirQualityData = asyncHandler(async (req, res) => {
  const { lat, lon } = req.query;
  const data = await getAirQuality(lat, lon);
  res.status(200).json({ success: true, data });
});

export default { getAirQualityData };