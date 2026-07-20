import { api } from "./api.js";

// Fetch current weather
export const fetchCurrentWeather = async ({
  lat,
  lon,
  city,
  units = "metric",
}) => {
  const params = city ? { city, units } : { lat, lon, units };

  const { data } = await api.get("/weather/current", {
    params,
  });

  return data.data;
};

// Fetch air quality
export const fetchAirQuality = async ({ lat, lon }) => {
  const { data } = await api.get("/weather/air-quality", {
    params: { lat, lon },
  });

  return data.data;
};

export default {
  fetchCurrentWeather,
  fetchAirQuality,
};