import { AQI_LABELS } from "../../utils/constants.js";

const AirQuality = ({ airQuality }) => {
  if (!airQuality) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <p className="font-mono text-xs uppercase tracking-wider text-mist-400">Air Quality</p>
        <p className="mt-2 font-mono text-sm text-mist-400">Not available</p>
      </div>
    );
  }

  const info = AQI_LABELS[airQuality.aqi] || AQI_LABELS[3];

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="font-mono text-xs uppercase tracking-wider text-mist-400">Air Quality</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: info.color }} />
        <p className="font-mono text-2xl text-parchment-050">{info.label}</p>
      </div>
      <p className="mt-1 font-mono text-[11px] text-mist-400">
        PM2.5 {airQuality.components?.pm2_5?.toFixed(1) ?? "--"} µg/m³
      </p>
    </div>
  );
};

export default AirQuality;
