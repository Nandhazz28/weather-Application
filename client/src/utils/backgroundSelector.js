import { resolveWeatherCategory, isDaytime } from "./weatherCode.js";
import { WEATHER_CONDITIONS } from "./constants.js";

// Decides which animation component key BackgroundManager should render,
// given the current weather payload from the API.
export const selectBackground = (weather) => {
  if (!weather) return WEATHER_CONDITIONS.CLEAR;

  const day = isDaytime(weather.observedAt, weather.sunrise, weather.sunset);
  return resolveWeatherCategory(weather.condition?.main, day);
};

export default selectBackground;