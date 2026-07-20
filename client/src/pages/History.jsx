import { useNavigate } from "react-router-dom";
import { useSearchHistory } from "../hooks/useSearchHistory.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocation } from "../hooks/useLocation.js";
import Loader from "../components/common/Loader.jsx";
import Button from "../components/common/Button.jsx";
import { formatFullDate } from "../utils/formatDate.js";

const History = () => {
  const { isAuthenticated } = useAuth();
  const { history, loading, error, clear, removeItem } = useSearchHistory();
  const { selectLocation } = useLocation();
  const navigate = useNavigate();

  const handleOpen = (item) => {
    selectLocation({ name: item.cityName, country: item.country, lat: item.lat, lon: item.lon });
    navigate("/dashboard");
  };

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="font-display text-2xl italic text-parchment-050">Sign in to see your search history.</p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl italic text-parchment-050">Search history</h1>
        {history.length > 0 && (
          <Button variant="ghost" size="sm" onClick={clear}>Clear all</Button>
        )}
      </div>

      {loading && <Loader label="Loading your history…" />}
      {error && <p className="font-mono text-sm text-storm-500">{error}</p>}

      {!loading && history.length === 0 && (
        <p className="font-mono text-sm text-mist-400">No searches yet — look up a city on the Dashboard.</p>
      )}

      <div className="flex flex-col gap-3">
        {history.map((item) => (
          <div
            key={item._id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
          >
            <button onClick={() => handleOpen(item)} className="text-left">
              <p className="text-parchment-050">{item.cityName}{item.country ? `, ${item.country}` : ""}</p>
              <p className="font-mono text-xs text-mist-400">{formatFullDate(Math.floor(new Date(item.createdAt).getTime() / 1000))}</p>
            </button>
            <Button variant="ghost" size="sm" onClick={() => removeItem(item._id)}>Remove</Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default History;