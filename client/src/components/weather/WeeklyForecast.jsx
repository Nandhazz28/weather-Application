import WeatherIcon from "../common/WeatherIcon.jsx";
import { getWeatherIconKey } from "../../utils/weatherIcon.js";
import { formatTemperature } from "../../utils/temperature.js";
import { formatDateStringLabel } from "../../utils/formatDate.js";

const WeeklyForecast = ({ daily, unit = "metric" }) => {
  if (!daily || daily.length === 0) return null;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="mb-3 font-mono text-xs uppercase tracking-wider text-mist-400">5-Day Outlook</p>
      <div className="flex flex-col divide-y divide-white/10">
        {daily.map((day) => (
          <div key={day.date} className="flex items-center justify-between gap-3 py-2.5">
            <span className="w-12 font-mono text-sm text-parchment-050">{formatDateStringLabel(day.date)}</span>
            <WeatherIcon iconKey={getWeatherIconKey(day.condition?.id)} className="h-6 w-6 text-brass-300" />
            <span className="flex-1 truncate text-right font-mono text-xs capitalize text-mist-400">
              {day.condition?.description}
            </span>
            <span className="font-mono text-sm text-parchment-050">{formatTemperature(day.tempMax, unit)}</span>
            <span className="font-mono text-sm text-mist-400">{formatTemperature(day.tempMin, unit)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklyForecast;
