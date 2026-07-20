import { api } from "./api.js";

// Fetch 5-day forecast
export const fetchForecast = async ({
  lat,
  lon,
  city,
  units = "metric",
}) => {
  const params = city ? { city, units } : { lat, lon, units };

  const { data } = await api.get("/forecast", {
    params,
  });

  return data.data;
};

export default {
  fetchForecast,
};