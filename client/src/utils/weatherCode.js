import { WEATHER_CONDITIONS } from "./constants.js";

// Maps an OpenWeather "main" condition + day/night flag to one of the
// internal categories the animation layer (animations/) knows how to render.
export const resolveWeatherCategory = (conditionMain, isDay = true) => {
  const main = (conditionMain || "").toLowerCase();

  if (!isDay && (main === "clear" || main === "clouds")) {
    return WEATHER_CONDITIONS.NIGHT;
  }

  switch (main) {
    case "clear":
      return WEATHER_CONDITIONS.CLEAR;
    case "clouds":
      return WEATHER_CONDITIONS.CLOUDS;
    case "drizzle":
    case "rain":
      return WEATHER_CONDITIONS.RAIN;
    case "snow":
      return WEATHER_CONDITIONS.SNOW;
    case "thunderstorm":
      return WEATHER_CONDITIONS.THUNDERSTORM;
    case "mist":
    case "fog":
    case "haze":
    case "smoke":
    case "dust":
    case "sand":
      return WEATHER_CONDITIONS.FOG;
    default:
      return WEATHER_CONDITIONS.CLOUDS;
  }
};

export const isDaytime = (currentUnix, sunriseUnix, sunsetUnix) => {
  if (!sunriseUnix || !sunsetUnix) return true;
  return currentUnix >= sunriseUnix && currentUnix < sunsetUnix;
};

export default resolveWeatherCategory;