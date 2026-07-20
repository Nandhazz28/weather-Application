import { UNIT_SYMBOL } from "./constants.js";

export const formatTemperature = (value, unit = "metric", { withSymbol = true } = {}) => {
  if (value === undefined || value === null || Number.isNaN(value)) return "--";
  const rounded = Math.round(value);
  return withSymbol ? `${rounded}${UNIT_SYMBOL[unit]}` : `${rounded}`;
};

export const celsiusToFahrenheit = (celsius) => (celsius * 9) / 5 + 32;

export default formatTemperature;