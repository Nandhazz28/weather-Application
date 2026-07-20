import { createContext, useEffect, useState, useCallback, useMemo } from "react";
import { THEME_STORAGE_KEY } from "../utils/constants.js";

export const ThemeContext = createContext(null);

// "preference" is what the user asked for: "light" | "dark" | "system".
// "resolvedTheme" is what should actually be painted: "light" | "dark".
// Keeping these separate lets Settings offer a real tri-state control while
// every other consumer (Navbar icon, CSS) only ever needs the resolved value.
const getStoredPreference = () => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
};

const getSystemTheme = () =>
  window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const resolveTheme = (preference) => (preference === "system" ? getSystemTheme() : preference);

// index.html runs a tiny inline script (before React mounts) that applies the
// exact same resolution logic directly to documentElement.dataset.theme, so
// there is never a flash of the wrong theme while React hydrates. This just
// mirrors that already-applied value on first render instead of guessing.
export const ThemeProvider = ({ children }) => {
  const [preference, setPreference] = useState(getStoredPreference);
  const [resolvedTheme, setResolvedTheme] = useState(() => resolveTheme(getStoredPreference()));

  // Apply + persist whenever the user's preference changes.
  useEffect(() => {
    const next = resolveTheme(preference);
    setResolvedTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  }, [preference]);

  // While on "system", keep tracking OS-level changes live (e.g. the user's
  // OS switches from light to dark at sunset) without needing a re-toggle.
  useEffect(() => {
    if (preference !== "system") return undefined;

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => {
      const next = getSystemTheme();
      setResolvedTheme(next);
      document.documentElement.dataset.theme = next;
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [preference]);

  // Explicit light/dark toggle (used by the Navbar icon button). This always
  // locks in an explicit choice, matching the "toggle" mental model; anyone
  // who wants to go back to following the OS uses the Settings page instead.
  const toggleTheme = useCallback(() => {
    setPreference((prevPreference) => (resolveTheme(prevPreference) === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(
    () => ({ theme: resolvedTheme, preference, setTheme: setPreference, toggleTheme }),
    [resolvedTheme, preference, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeContext;