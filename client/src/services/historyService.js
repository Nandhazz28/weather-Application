import { api } from "./api.js";

export const fetchSearchHistory = async () => {
  const { data } = await api.get("/users/history");
  return data.data;
};

export const clearSearchHistory = async () => {
  const { data } = await api.delete("/users/history");
  return data;
};

export const deleteSearchHistoryItem = async (id) => {
  await api.delete(`/users/history/${id}`);
  return id;
};

export default { fetchSearchHistory, clearSearchHistory, deleteSearchHistoryItem };