export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const AUTH_TOKEN_KEY = "weather_app_token";
export const UNIT_STORAGE_KEY = "weather_app_unit";
export const THEME_STORAGE_KEY = "weather_app_theme";

export const UNITS = {
  METRIC: "metric",
  IMPERIAL: "imperial",
};

export const UNIT_SYMBOL = {
  [UNITS.METRIC]: "°C",
  [UNITS.IMPERIAL]: "°F",
};

export const WIND_UNIT = {
  [UNITS.METRIC]: "m/s",
  [UNITS.IMPERIAL]: "mph",
};

// Internal weather categories the animation layer understands.
export const WEATHER_CONDITIONS = {
  CLEAR: "clear",
  CLOUDS: "clouds",
  RAIN: "rain",
  SNOW: "snow",
  THUNDERSTORM: "thunderstorm",
  FOG: "fog",
  NIGHT: "night",
};

export const AQI_LABELS = {
  1: { label: "Good", color: "#5B8FB0" },
  2: { label: "Fair", color: "#7FAB7F" },
  3: { label: "Moderate", color: "#C9A24B" },
  4: { label: "Poor", color: "#C1502E" },
  5: { label: "Very Poor", color: "#8A2E1E" },
};