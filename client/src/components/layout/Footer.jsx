const Footer = () => (
  <footer className="border-t border-white/10 bg-ink-950/30 backdrop-blur-md">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
      <p className="font-mono text-xs text-mist-400">
        Weathervane — readings via OpenWeather
      </p>
      <p className="font-mono text-xs text-mist-400">© {new Date().getFullYear()}</p>
    </div>
  </footer>
);

export default Footer;