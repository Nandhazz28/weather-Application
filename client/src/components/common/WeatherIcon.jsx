// Renders a simple inline SVG glyph for a given weather icon key
// (see utils/weatherIcon.js for how the key is derived).
const ICON_PATHS = {
  clear: (
    <>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2.5v2.5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8" />
    </>
  ),
  cloud: (
    <path d="M7.5 18.5a4.25 4.25 0 0 1-.4-8.48 5.5 5.5 0 0 1 10.65-1.9 4 4 0 0 1-.9 7.88h-9.35Z" />
  ),
  drizzle: (
    <>
      <path d="M7.5 14.5a4.25 4.25 0 0 1-.4-8.48 5.5 5.5 0 0 1 10.65-1.9 4 4 0 0 1-.9 7.88H7.5Z" />
      <path d="M8 18.5v2M12 18.5v2M16 18.5v2" />
    </>
  ),
  rain: (
    <>
      <path d="M7.5 13.5a4.25 4.25 0 0 1-.4-8.48 5.5 5.5 0 0 1 10.65-1.9 4 4 0 0 1-.9 7.88H7.5Z" />
      <path d="M8 17v3M12 17v3M16 17v3" />
    </>
  ),
  thunderstorm: (
    <>
      <path d="M7.5 12.5a4.25 4.25 0 0 1-.4-8.48 5.5 5.5 0 0 1 10.65-1.9 4 4 0 0 1-.9 7.88H7.5Z" />
      <path d="M13 13.5 10 18h3l-1.5 4.5 5-6H13.5L13 13.5Z" />
    </>
  ),
  snow: (
    <>
      <path d="M7.5 13.5a4.25 4.25 0 0 1-.4-8.48 5.5 5.5 0 0 1 10.65-1.9 4 4 0 0 1-.9 7.88H7.5Z" />
      <path d="M8 17.5v4M6 19.5h4M12 17.5v4M10 19.5h4M16 17.5v4M14 19.5h4" />
    </>
  ),
  fog: (
    <>
      <path d="M4 9.5h13.5M4 13h16M4 16.5h16M6 20h12" />
    </>
  ),
};

const WeatherIcon = ({ iconKey = "cloud", className = "h-6 w-6" }) => {
  const path = ICON_PATHS[iconKey] || ICON_PATHS.cloud;

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {path}
    </svg>
  );
};

export default WeatherIcon;
