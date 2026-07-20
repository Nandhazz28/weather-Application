import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";
import { useTheme } from "../hooks/useTheme.js";
import { useWeather } from "../hooks/useWeather.js";
import Input from "../components/common/Input.jsx";
import Button from "../components/common/Button.jsx";
import * as authService from "../services/authService.js";
import { UNITS } from "../utils/constants.js";

const Settings = () => {
  const { user, isAuthenticated, updateUser } = useAuth();
  const { preference, setTheme } = useTheme();
  const { unit, toggleUnit } = useWeather();
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="font-display text-2xl italic text-parchment-050">Sign in to manage your settings.</p>
      </section>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const updated = await authService.updateProfile({ name });
      updateUser(updated);
      setMessage("Profile updated");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="mx-auto max-w-lg px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl italic text-parchment-050">Settings</h1>

      <form onSubmit={handleSave} className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
        <Input id="name" label="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input id="email" label="Email" value={user?.email || ""} disabled />
        {message && <p className="font-mono text-xs text-brass-500">{message}</p>}
        {error && <p className="font-mono text-xs text-storm-500">{error}</p>}
        <Button type="submit" loading={saving}>Save changes</Button>
      </form>

      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-mist-400">Temperature unit</span>
          <Button variant="outline" size="sm" onClick={toggleUnit}>
            {unit === UNITS.METRIC ? "°C — switch to °F" : "°F — switch to °C"}
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-mist-400">Theme</span>
          <div
            role="radiogroup"
            aria-label="Theme"
            className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1"
          >
            {[
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
              { value: "system", label: "System" },
            ].map(({ value, label }) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={preference === value}
                onClick={() => setTheme(value)}
                className={`rounded-full px-3 py-1.5 font-mono text-xs transition-colors ${
                  preference === value
                    ? "bg-brass-500 text-ink-950"
                    : "text-parchment-050/70 hover:text-parchment-050"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Settings;