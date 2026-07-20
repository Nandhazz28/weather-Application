import { useState, useEffect, useRef, useCallback } from "react";
import { searchLocations } from "../../services/locationService.js";

const SearchBar = ({ onSelect, placeholder = "Search for a city…", autoFocus = false }) => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      return undefined;
    }

    setLoading(true);
    setError(null);
    const timeout = setTimeout(async () => {
      try {
        const places = await searchLocations(query.trim(), 6);
        setResults(places);
        setOpen(true);
      } catch (err) {
        setError(err.message);
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(timeout);
  }, [query]);

  const handleSelect = useCallback(
    (place) => {
      onSelect?.(place);
      setQuery("");
      setResults([]);
      setOpen(false);
    },
    [onSelect]
  );

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-md focus-within:border-brass-500">
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-mist-400" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" strokeLinecap="round" />
        </svg>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          aria-label="Search for a city"
          className="w-full bg-transparent text-sm text-parchment-050 placeholder:text-mist-400/70 outline-none"
        />
        {loading && <span className="h-3 w-3 shrink-0 animate-spin rounded-full border-2 border-brass-500 border-t-transparent" />}
      </div>

      {open && (results.length > 0 || error) && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-white/10 bg-ink-900/95 shadow-xl backdrop-blur-md">
          {error && <li className="px-4 py-3 text-sm text-storm-500">{error}</li>}
          {results.map((place) => (
            <li key={`${place.lat}-${place.lon}`}>
              <button
                type="button"
                onClick={() => handleSelect(place)}
                className="flex w-full flex-col items-start px-4 py-2.5 text-left text-sm text-parchment-050 hover:bg-white/10"
              >
                <span>{place.name}{place.state ? `, ${place.state}` : ""}</span>
                <span className="font-mono text-xs text-mist-400">{place.country}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;