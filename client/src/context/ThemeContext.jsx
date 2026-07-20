import { createContext, useEffect, useState, useCallback, useMemo } from "react";
import { THEME_STORAGE_KEY } from "../utils/constants.js";

export const ThemeContext = createContext(null);

const getStoredPreference = () => {
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
};

const getSystemTheme = () =>
  window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const resolveTheme = (preference) => (preference === "system" ? getSystemTheme() : preference);

export const ThemeProvider = ({ children }) => {
  const [preference, setPreference] = useState(getStoredPreference);
  const [resolvedTheme, setResolvedTheme] = useState(() => resolveTheme(getStoredPreference()));

  useEffect(() => {
    const next = resolveTheme(preference);
    setResolvedTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem(THEME_STORAGE_KEY, preference);
  }, [preference]);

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