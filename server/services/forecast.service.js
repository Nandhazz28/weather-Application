import { weatherApiClient } from "../config/weatherApi.js";

const shapeEntry = (entry) => ({
  timestamp: entry.dt,
  temperature: entry.main.temp,
  feelsLike: entry.main.feels_like,
  humidity: entry.main.humidity,
  windSpeed: entry.wind.speed,
  pop: entry.pop || 0, // probability of precipitation
  condition: {
    id: entry.weather[0].id,
    main: entry.weather[0].main,
    description: entry.weather[0].description,
    icon: entry.weather[0].icon,
  },
});

// Groups the 3-hour forecast entries into per-day summaries
// (min/max temp, dominant condition at midday).
const buildDailySummary = (list) => {
  const byDate = new Map();

  list.forEach((entry) => {
    const date = entry.dt_txt.split(" ")[0];
    if (!byDate.has(date)) byDate.set(date, []);
    byDate.get(date).push(entry);
  });

  return Array.from(byDate.entries()).map(([date, entries]) => {
    const temps = entries.map((e) => e.main.temp);
    // prefer the entry closest to midday as representative of the day
    const midday = entries.reduce((closest, e) => {
      const hour = Number(e.dt_txt.split(" ")[1].split(":")[0]);
      const closestHour = Number(closest.dt_txt.split(" ")[1].split(":")[0]);
      return Math.abs(hour - 12) < Math.abs(closestHour - 12) ? e : closest;
    }, entries[0]);

    return {
      date,
      tempMin: Math.min(...temps),
      tempMax: Math.max(...temps),
      humidity: midday.main.humidity,
      windSpeed: midday.wind.speed,
      pop: Math.max(...entries.map((e) => e.pop || 0)),
      condition: {
        id: midday.weather[0].id,
        main: midday.weather[0].main,
        description: midday.weather[0].description,
        icon: midday.weather[0].icon,
      },
    };
  });
};

export const getForecast = async (lat, lon, units = "metric") => {
  const { data } = await weatherApiClient.get("/data/2.5/forecast", {
    params: { lat, lon, units },
  });

  const hourly = data.list.slice(0, 16).map(shapeEntry); // next 48 hours (3h steps)
  const daily = buildDailySummary(data.list).slice(0, 5); // 5 day outlook

  return {
    cityName: data.city.name,
    country: data.city.country,
    timezone: data.city.timezone,
    hourly,
    daily,
  };
};

export default { getForecast };