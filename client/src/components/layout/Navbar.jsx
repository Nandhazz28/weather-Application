import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth.js";
import { useWeather } from "../../hooks/useWeather.js";
import { useTheme } from "../../hooks/useTheme.js";
import Button from "../common/Button.jsx";
import AuthModal from "../common/AuthModal.jsx";
import { UNITS } from "../../utils/constants.js";

const linkClass = ({ isActive }) =>
  `font-mono text-xs uppercase tracking-wider transition-colors ${
    isActive
      ? "text-brass-500"
      : "text-parchment-050/70 hover:text-parchment-050"
  }`;

const Navbar = () => {
  const { isAuthenticated, user, logout } = useAuth();
  const { unit, toggleUnit } = useWeather();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [authMode, setAuthMode] = useState(null);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-950/30 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2 font-display text-xl italic text-parchment-050"
        >
          <span className="text-brass-500">◐</span> Weathervane
        </NavLink>

        <div className="hidden items-center gap-6 md:flex">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/favorites" className={linkClass}>
            Favorites
          </NavLink>
          <NavLink to="/history" className={linkClass}>
            History
          </NavLink>
          <NavLink to="/settings" className={linkClass}>
            Settings
          </NavLink>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleUnit}
            aria-label="Toggle temperature unit"
            className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-xs text-parchment-050 hover:border-brass-500"
          >
            °{unit === UNITS.METRIC ? "C" : "F"}
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all duration-300 hover:border-brass-500 hover:bg-white/10"
          >
            <span className="text-lg">{theme === "dark" ? "🌞" : "🌙"}</span>
          </button>
          {isAuthenticated ? (
            <div className="hidden items-center gap-2 sm:flex">
              <span className="font-mono text-xs text-mist-400">
                {user?.name}
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                Sign out
              </Button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAuthMode("login")}
              >
                Sign in
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setAuthMode("register")}
              >
                Sign up
              </Button>
            </div>
          )}

          <button
            className="rounded-full border border-white/15 p-2 text-parchment-050 md:hidden"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="flex flex-col gap-3 border-t border-white/10 bg-ink-950/80 px-4 py-4 md:hidden">
          <NavLink
            to="/dashboard"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/favorites"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Favorites
          </NavLink>
          <NavLink
            to="/history"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            History
          </NavLink>
          <NavLink
            to="/settings"
            className={linkClass}
            onClick={() => setMenuOpen(false)}
          >
            Settings
          </NavLink>
          {isAuthenticated ? (
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Sign out
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setAuthMode("login")}
              >
                Sign in
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setAuthMode("register")}
              >
                Sign up
              </Button>
            </div>
          )}
        </div>
      )}

      <AuthModal
        open={!!authMode}
        onClose={() => setAuthMode(null)}
        initialMode={authMode || "login"}
      />
    </header>
  );
};

export default Navbar;
