import { api } from "./api.js";

export const fetchFavorites = async () => {
  const { data } = await api.get("/favorites");
  return data.data;
};

export const addFavorite = async ({ cityName, country, state, lat, lon }) => {
  const { data } = await api.post("/favorites", { cityName, country, state, lat, lon });
  return data.data;
};

export const removeFavorite = async (id) => {
  await api.delete(`/favorites/${id}`);
  return id;
};

export default { fetchFavorites, addFavorite, removeFavorite };