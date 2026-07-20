import { api } from "./api.js";

export const registerUser = async ({ name, email, password }) => {
  const { data } = await api.post("/users/register", { name, email, password });
  return data.data;
};

export const loginUser = async ({ email, password }) => {
  const { data } = await api.post("/users/login", { email, password });
  return data.data;
};

export const fetchProfile = async () => {
  const { data } = await api.get("/users/profile");
  return data.data;
};

export const updateProfile = async (updates) => {
  const { data } = await api.put("/users/profile", updates);
  return data.data;
};

export default { registerUser, loginUser, fetchProfile, updateProfile };