const VARIANTS = {
  primary:
    "bg-brass-500 text-ink-950 hover:bg-brass-300 focus-visible:outline-brass-500",
  ghost:
    "bg-white/10 text-parchment-050 hover:bg-white/20 backdrop-blur-sm border border-white/15",
  outline:
    "bg-transparent border border-brass-500/60 text-brass-300 hover:bg-brass-500/10",
  danger: "bg-storm-500/90 text-parchment-050 hover:bg-storm-500",
};

const SIZES = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  ...props
}) => (
  <button
    type={type}
    disabled={disabled || loading}
    className={`inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    {...props}
  >
    {loading && (
      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
    )}
    {children}
  </button>
);

export default Button;