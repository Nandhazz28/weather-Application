import WeatherIcon from "../common/WeatherIcon.jsx";
import { getWeatherIconKey } from "../../utils/weatherIcon.js";
import { formatTemperature } from "../../utils/temperature.js";
import { formatHour } from "../../utils/formatTime.js";

const HourlyForecast = ({ hourly, timezone = 0, unit = "metric" }) => {
  if (!hourly || hourly.length === 0) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="mb-3 font-mono text-xs uppercase tracking-wider text-mist-400">Hourly</p>
      <div className="flex gap-4 overflow-x-auto pb-1">
        {hourly.map((entry) => (
          <div key={entry.timestamp} className="flex min-w-[64px] flex-col items-center gap-2">
            <span className="font-mono text-xs text-mist-400">{formatHour(entry.timestamp, timezone)}</span>
            <WeatherIcon iconKey={getWeatherIconKey(entry.condition?.id)} className="h-6 w-6 text-brass-300" />
            <span className="font-mono text-sm text-parchment-050">{formatTemperature(entry.temperature, unit)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
