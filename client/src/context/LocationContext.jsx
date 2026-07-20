import { createContext, useState, useCallback } from "react";
import { reverseGeocode } from "../services/locationService.js";

export const LocationContext = createContext(null);

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(null);

  const selectLocation = useCallback((place) => {
    setError(null);
    setLocation(place);
  }, []);

  const locateCurrentPosition = useCallback(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser");
      return;
    }

    setLocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude: lat, longitude: lon } = position.coords;
        try {
          const place = await reverseGeocode(lat, lon);
          setLocation(place);
        } catch {
          setLocation({ name: "Current location", country: "", lat, lon });
        } finally {
          setLocating(false);
        }
      },
      () => {
        setError("Unable to retrieve your location");
        setLocating(false);
      }
    );
  }, []);

  return (
    <LocationContext.Provider
      value={{ location, locating, error, selectLocation, locateCurrentPosition }}
    >
      {children}
    </LocationContext.Provider>
  );
};

export default LocationContext;