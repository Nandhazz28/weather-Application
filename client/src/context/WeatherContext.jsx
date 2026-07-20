import { createContext, useState, useCallback, useEffect, useContext } from "react";
import { fetchCurrentWeather, fetchAirQuality } from "../services/weatherService.js";
import { fetchForecast } from "../services/forecastService.js";
import { UNITS, UNIT_STORAGE_KEY } from "../utils/constants.js";
import { LocationContext } from "./LocationContext.jsx";

export const WeatherContext = createContext(null);

export const WeatherProvider = ({ children }) => {
  const { location } = useContext(LocationContext);

  const [unit, setUnit] = useState(() => localStorage.getItem(UNIT_STORAGE_KEY) || UNITS.METRIC);
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const toggleUnit = useCallback(() => {
    setUnit((prev) => {
      const next = prev === UNITS.METRIC ? UNITS.IMPERIAL : UNITS.METRIC;
      localStorage.setItem(UNIT_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const loadWeather = useCallback(async (place, units) => {
    if (!place) return;
    setLoading(true);
    setError(null);

    try {
      const [currentData, forecastData] = await Promise.all([
        fetchCurrentWeather({ lat: place.lat, lon: place.lon, units }),
        fetchForecast({ lat: place.lat, lon: place.lon, units }),
      ]);
      setCurrent(currentData);
      setForecast(forecastData);

      fetchAirQuality({ lat: place.lat, lon: place.lon })
        .then(setAirQuality)
        .catch(() => setAirQuality(null));
    } catch (err) {
      setError(err.message);
      setCurrent(null);
      setForecast(null);
    } finally {
      setLoading(false);
    }
  }, []);

  // Re-fetch whenever the selected location or unit preference changes.
  useEffect(() => {
    if (location) loadWeather(location, unit);
  }, [location, unit, loadWeather]);

  return (
    <WeatherContext.Provider
      value={{ current, forecast, airQuality, unit, loading, error, toggleUnit, refetch: () => loadWeather(location, unit) }}
    >
      {children}
    </WeatherContext.Provider>
  );
};

export default WeatherContext;
