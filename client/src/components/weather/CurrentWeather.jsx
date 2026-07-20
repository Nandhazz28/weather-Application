import WeatherIcon from "../common/WeatherIcon.jsx";
import { getWeatherIconKey } from "../../utils/weatherIcon.js";
import { formatTemperature } from "../../utils/temperature.js";
import { UNITS } from "../../utils/constants.js";

const TEMP_SCALE = { [UNITS.METRIC]: [-20, 45], [UNITS.IMPERIAL]: [-4, 113] };
const ARC_START = 135; // degrees, bottom-left
const ARC_SWEEP = 270; // degrees, clockwise

const polarToCartesian = (cx, cy, r, angleDeg) => {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
};

const describeArc = (cx, cy, r, startAngle, endAngle) => {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`;
};

// The signature element: a brass-rimmed instrument gauge showing the
// current temperature, with tick marks and an arc fill on a fixed scale.
const CurrentWeather = ({ weather, unit = "metric" }) => {
  if (!weather) return null;

  const [min, max] = TEMP_SCALE[unit];
  const percent = Math.min(1, Math.max(0, (weather.temperature - min) / (max - min)));
  const fillAngle = ARC_START + ARC_SWEEP * percent;
  const ticks = Array.from({ length: 12 }, (_, i) => ARC_START + (ARC_SWEEP / 11) * i);

  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-mist-400">Current conditions</p>
        <h1 className="font-display text-3xl italic text-parchment-050 sm:text-4xl">
          {weather.cityName}{weather.country ? `, ${weather.country}` : ""}
        </h1>
      </div>

      <div className="relative h-64 w-64 sm:h-72 sm:w-72">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-0">
          <circle cx="100" cy="100" r="94" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
          <path
            d={describeArc(100, 100, 82, ARC_START, ARC_START + ARC_SWEEP)}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d={describeArc(100, 100, 82, ARC_START, fillAngle)}
            fill="none"
            stroke="#C9A24B"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {ticks.map((angle, i) => {
            const outer = polarToCartesian(100, 100, 94, angle);
            const inner = polarToCartesian(100, 100, 86, angle);
            return (
              <line
                key={i}
                x1={inner.x}
                y1={inner.y}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(246,243,234,0.35)"
                strokeWidth="1.5"
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <WeatherIcon
            iconKey={getWeatherIconKey(weather.condition?.id)}
            className="h-9 w-9 text-brass-300"
          />
          <p className="mt-1 font-mono text-5xl text-parchment-050 sm:text-6xl">
            {formatTemperature(weather.temperature, unit)}
          </p>
          <p className="font-mono text-xs capitalize text-mist-400">{weather.condition?.description}</p>
        </div>
      </div>

      <div className="flex gap-6 font-mono text-sm text-mist-400">
        <span>Feels like {formatTemperature(weather.feelsLike, unit)}</span>
        <span>↑ {formatTemperature(weather.tempMax, unit)}</span>
        <span>↓ {formatTemperature(weather.tempMin, unit)}</span>
      </div>
    </div>
  );
};

export default CurrentWeather;