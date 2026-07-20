import { WIND_UNIT } from "../../utils/constants.js";

const WindCard = ({ speed, deg, unit = "metric" }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
    <p className="font-mono text-xs uppercase tracking-wider text-mist-400">Wind</p>
    <div className="mt-2 flex items-center gap-3">
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8 text-brass-500 transition-transform duration-700"
        style={{ transform: `rotate(${deg ?? 0}deg)` }}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v18M12 3l-4 4M12 3l4 4" />
      </svg>
      <p className="font-mono text-2xl text-parchment-050">
        {speed !== undefined ? Math.round(speed) : "--"}
        <span className="text-sm text-mist-400"> {WIND_UNIT[unit]}</span>
      </p>
    </div>
  </div>
);

export default WindCard;