import { weatherApiClient } from "../config/weatherApi.js";

// Current weather conditions for a coordinate pair.
export const getCurrentWeather = async (lat, lon, units = "metric") => {
  const { data } = await weatherApiClient.get("/data/2.5/weather", {
    params: { lat, lon, units },
  });

  return {
    cityName: data.name,
    country: data.sys?.country || null,
    lat: data.coord.lat,
    lon: data.coord.lon,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    tempMin: data.main.temp_min,
    tempMax: data.main.temp_max,
    pressure: data.main.pressure,
    humidity: data.main.humidity,
    visibility: data.visibility,
    windSpeed: data.wind.speed,
    windDeg: data.wind.deg,
    windGust: data.wind.gust || null,
    cloudiness: data.clouds.all,
    condition: {
      id: data.weather[0].id,
      main: data.weather[0].main,
      description: data.weather[0].description,
      icon: data.weather[0].icon,
    },
    sunrise: data.sys.sunrise,
    sunset: data.sys.sunset,
    timezone: data.timezone,
    observedAt: data.dt,
  };
};

// Air quality index + pollutant breakdown for a coordinate pair.
export const getAirQuality = async (lat, lon) => {
  const { data } = await weatherApiClient.get("/data/2.5/air_pollution", {
    params: { lat, lon },
  });

  const entry = data.list[0];

  return {
    aqi: entry.main.aqi, // 1 (Good) - 5 (Very Poor)
    components: entry.components,
    measuredAt: entry.dt,
  };
};

export default { getCurrentWeather, getAirQuality };