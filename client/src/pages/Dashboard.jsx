import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "../hooks/useLocation.js";
import { useWeather } from "../hooks/useWeather.js";
import { useAuth } from "../hooks/useAuth.js";
import { useFavorites } from "../hooks/useFavorites.js";
import SearchBar from "../components/common/SearchBar.jsx";
import Button from "../components/common/Button.jsx";
import Loader from "../components/common/Loader.jsx";
import CurrentWeather from "../components/weather/CurrentWeather.jsx";
import HourlyForecast from "../components/weather/HourlyForecast.jsx";
import WeeklyForecast from "../components/weather/WeeklyForecast.jsx";
import WeatherDetails from "../components/weather/WeatherDetails.jsx";

const Dashboard = () => {
  const { location, selectLocation } = useLocation();
  const { current, forecast, airQuality, unit, loading, error } = useWeather();
  const { isAuthenticated } = useAuth();
  const { favorites, add, remove, isFavorite } = useFavorites();
  const navigate = useNavigate();

  useEffect(() => {
    if (!location) navigate("/");
  }, [location, navigate]);

  if (!location) return null;

  const favorited = isFavorite(location.lat, location.lon);

  const handleFavoriteToggle = async () => {
    if (!isAuthenticated) return;
    if (favorited) {
      const match = favorites.find((f) => f.lat === location.lat && f.lon === location.lon);
      if (match) await remove(match._id);
    } else {
      await add({
        cityName: current?.cityName || location.name,
        country: current?.country || location.country,
        state: location.state,
        lat: location.lat,
        lon: location.lon,
      });
    }
  };

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:max-w-xs">
          <SearchBar onSelect={selectLocation} placeholder="Change city…" />
        </div>
        {isAuthenticated && (
          <Button variant={favorited ? "primary" : "outline"} size="sm" onClick={handleFavoriteToggle}>
            {favorited ? "★ Favorited" : "☆ Add to favorites"}
          </Button>
        )}
      </div>

      {loading && <Loader label="Reading current conditions…" />}
      {error && <p className="text-center font-mono text-sm text-storm-500">{error}</p>}

      {current && !loading && (
        <>
          <CurrentWeather weather={current} unit={unit} />
          <HourlyForecast hourly={forecast?.hourly} timezone={current.timezone} unit={unit} />
          <div className="grid gap-6 lg:grid-cols-2">
            <WeeklyForecast daily={forecast?.daily} unit={unit} />
            <WeatherDetails current={current} airQuality={airQuality} unit={unit} />
          </div>
        </>
      )}
    </section>
  );
};

export default Dashboard;