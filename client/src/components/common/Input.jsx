const Input = ({ label, id, error, className = "", ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-wider text-mist-400">
        {label}
      </label>
    )}
    <input
      id={id}
      className={`rounded-lg border border-white/15 bg-white/5 px-3.5 py-2.5 text-parchment-050 placeholder:text-mist-400/70 backdrop-blur-sm transition-colors focus:border-brass-500 ${
        error ? "border-storm-500" : ""
      } ${className}`}
      {...props}
    />
    {error && <span className="text-xs text-storm-500">{error}</span>}
  </div>
);

export default Input;