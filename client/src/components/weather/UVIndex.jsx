const LEVELS = [
  { max: 2, label: "Low", color: "#5B8FB0" },
  { max: 5, label: "Moderate", color: "#C9A24B" },
  { max: 7, label: "High", color: "#D98A3D" },
  { max: 10, label: "Very High", color: "#C1502E" },
  { max: Infinity, label: "Extreme", color: "#8A2E1E" },
];

const UVIndex = ({ uvi }) => {
  if (uvi === undefined || uvi === null) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
        <p className="font-mono text-xs uppercase tracking-wider text-mist-400">UV Index</p>
        <p className="mt-2 font-mono text-sm text-mist-400">Not available</p>
      </div>
    );
  }

  const level = LEVELS.find((l) => uvi <= l.max);

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="font-mono text-xs uppercase tracking-wider text-mist-400">UV Index</p>
      <div className="mt-2 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: level.color }} />
        <p className="font-mono text-2xl text-parchment-050">{uvi.toFixed(1)}</p>
        <span className="font-mono text-xs text-mist-400">{level.label}</span>
      </div>
    </div>
  );
};

export default UVIndex;
