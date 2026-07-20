import { api } from "./api.js";

export const searchLocations = async (query, limit = 5) => {
  const { data } = await api.get("/location/search", { params: { q: query, limit } });
  return data.data;
};

export const reverseGeocode = async (lat, lon) => {
  const { data } = await api.get("/location/reverse", { params: { lat, lon } });
  return data.data;
};

export default { searchLocations, reverseGeocode };