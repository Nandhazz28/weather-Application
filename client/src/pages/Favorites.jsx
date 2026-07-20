import { useNavigate } from "react-router-dom";
import { useFavorites } from "../hooks/useFavorites.js";
import { useAuth } from "../hooks/useAuth.js";
import { useLocation } from "../hooks/useLocation.js";
import Loader from "../components/common/Loader.jsx";
import Button from "../components/common/Button.jsx";

const Favorites = () => {
  const { isAuthenticated } = useAuth();
  const { favorites, loading, error, remove } = useFavorites();
  const { selectLocation } = useLocation();
  const navigate = useNavigate();

  const handleOpen = (fav) => {
    selectLocation({ name: fav.cityName, country: fav.country, state: fav.state, lat: fav.lat, lon: fav.lon });
    navigate("/dashboard");
  };

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="font-display text-2xl italic text-parchment-050">Sign in to save favorite cities.</p>
        <p className="mt-2 text-sm text-parchment-050/70">
          Create a free account to keep a list of cities you check often.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 font-display text-2xl italic text-parchment-050">Favorite cities</h1>

      {loading && <Loader label="Fetching your favorites…" />}
      {error && <p className="font-mono text-sm text-storm-500">{error}</p>}

      {!loading && favorites.length === 0 && (
        <p className="font-mono text-sm text-mist-400">No favorites saved yet. Add one from the Dashboard.</p>
      )}

      <div className="flex flex-col gap-3">
        {favorites.map((fav) => (
          <div
            key={fav._id}
            className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md"
          >
            <button onClick={() => handleOpen(fav)} className="text-left">
              <p className="text-parchment-050">{fav.cityName}</p>
              <p className="font-mono text-xs text-mist-400">{fav.country}</p>
            </button>
            <Button variant="danger" size="sm" onClick={() => remove(fav._id)}>
              Remove
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Favorites;