import { useWeather } from "./useWeather.js";

export const useForecast = () => {
  const { forecast, loading, error } = useWeather();

  return {
    forecast,
    loading,
    error,
  };
};

export default useForecast;