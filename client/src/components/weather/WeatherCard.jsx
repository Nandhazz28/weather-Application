import WeatherIcon from "../common/WeatherIcon.jsx";
import { getWeatherIconKey } from "../../utils/weatherIcon.js";
import { formatTemperature } from "../../utils/temperature.js";

const WeatherCard = ({ place, weather, unit = "metric", onClick, action }) => (
  <button
    type="button"
    onClick={onClick}
    className="flex w-full items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-md transition-colors hover:border-brass-500/50"
  >
    <div className="flex items-center gap-3">
      <WeatherIcon
        iconKey={weather ? getWeatherIconKey(weather.condition?.id) : "cloud"}
        className="h-9 w-9 text-brass-300"
      />
      <div>
        <p className="text-parchment-050">{place?.cityName || place?.name}</p>
        <p className="font-mono text-xs text-mist-400">{place?.country}</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <p className="font-mono text-xl text-parchment-050">
        {weather ? formatTemperature(weather.temperature, unit) : "--"}
      </p>
      {action}
    </div>
  </button>
);

export default WeatherCard;