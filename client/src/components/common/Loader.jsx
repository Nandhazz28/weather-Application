const Loader = ({ label = "Reading the instruments…", size = "md" }) => {
  const dims = size === "sm" ? "h-6 w-6" : size === "lg" ? "h-14 w-14" : "h-9 w-9";

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-6" role="status" aria-live="polite">
      <div className={`relative ${dims}`}>
        <div className="absolute inset-0 rounded-full border-2 border-brass-500/25" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-brass-500" />
      </div>
      {label && <p className="font-mono text-xs uppercase tracking-wider text-mist-400">{label}</p>}
    </div>
  );
};

export default Loader;