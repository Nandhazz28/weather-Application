import { formatTime } from "../../utils/formatTime.js";

const SunriseSunset = ({ sunrise, sunset, timezone = 0 }) => (
  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
    <p className="font-mono text-xs uppercase tracking-wider text-mist-400">Sun</p>
    <div className="mt-3 flex items-center justify-between">
      <div className="flex flex-col items-start gap-1">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-brass-500" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path strokeLinecap="round" d="M12 3v3M4.2 11H2M22 11h-2.2M5.6 5.6l1.5 1.5M18.4 5.6l-1.5 1.5M4 18h16" />
          <path d="M6 15a6 6 0 0 1 12 0" />
        </svg>
        <span className="font-mono text-sm text-parchment-050">{formatTime(sunrise, timezone)}</span>
        <span className="font-mono text-[10px] uppercase text-mist-400">Rise</span>
      </div>
      <div className="h-px flex-1 mx-3 bg-white/10" />
      <div className="flex flex-col items-end gap-1">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-sky-500" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path strokeLinecap="round" d="M12 3v3M4.2 11H2M22 11h-2.2M5.6 5.6l1.5 1.5M18.4 5.6l-1.5 1.5M4 18h16" />
          <path d="M18 15a6 6 0 0 0-12 0" />
        </svg>
        <span className="font-mono text-sm text-parchment-050">{formatTime(sunset, timezone)}</span>
        <span className="font-mono text-[10px] uppercase text-mist-400">Set</span>
      </div>
    </div>
  </div>
);

export default SunriseSunset;
