import { useNavigate } from "react-router-dom";
import SearchBar from "../components/common/SearchBar.jsx";
import Button from "../components/common/Button.jsx";
import { useLocation } from "../hooks/useLocation.js";

const Home = () => {
  const { selectLocation, locateCurrentPosition, locating, error } = useLocation();
  const navigate = useNavigate();

  const handleSelect = (place) => {
    selectLocation(place);
    navigate("/dashboard");
  };

  const handleUseLocation = () => {
    locateCurrentPosition();
    navigate("/dashboard");
  };

  return (
    <section className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center gap-8 px-4 text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass-500">Weathervane</p>
        <h1 className="mt-3 font-display text-4xl italic text-parchment-050 sm:text-5xl">
          Read the sky like an instrument.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm text-parchment-050/70">
          Search any city for a live, animated reading of current conditions, the hourly
          outlook, and the week ahead.
        </p>
      </div>

      <div className="w-full max-w-md">
        <SearchBar onSelect={handleSelect} autoFocus />
        {error && <p className="mt-2 font-mono text-xs text-storm-500">{error}</p>}
      </div>

      <Button variant="outline" onClick={handleUseLocation} loading={locating}>
        Use my current location
      </Button>
    </section>
  );
};

export default Home;