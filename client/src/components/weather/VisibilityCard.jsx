const VisibilityCard = ({ visibility }) => {
  const km = visibility !== undefined ? (visibility / 1000).toFixed(1) : null;
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md">
      <p className="font-mono text-xs uppercase tracking-wider text-mist-400">Visibility</p>
      <p className="mt-2 font-mono text-2xl text-parchment-050">
        {km ?? "--"}<span className="text-sm text-mist-400"> km</span>
      </p>
    </div>
  );
};

export default VisibilityCard;
