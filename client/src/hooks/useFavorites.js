import { useState, useEffect, useCallback } from "react";
import { useAuth } from "./useAuth.js";
import * as favoritesService from "../services/favoritesService.js";

export const useFavorites = () => {
  const { isAuthenticated } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    if (!isAuthenticated) {
      setFavorites([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await favoritesService.fetchFavorites();
      setFavorites(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    load();
  }, [load]);

  const add = useCallback(async (place) => {
    const favorite = await favoritesService.addFavorite(place);
    setFavorites((prev) => [favorite, ...prev]);
    return favorite;
  }, []);

  const remove = useCallback(async (id) => {
    await favoritesService.removeFavorite(id);
    setFavorites((prev) => prev.filter((fav) => fav._id !== id));
  }, []);

  const isFavorite = useCallback(
    (lat, lon) => favorites.some((fav) => fav.lat === lat && fav.lon === lon),
    [favorites]
  );

  return { favorites, loading, error, add, remove, isFavorite, refetch: load };
};

export default useFavorites;