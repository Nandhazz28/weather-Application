import axios from "axios";
import { env } from "./env.js";

// Preconfigured axios client for the OpenWeather API.
// The API key is injected automatically on every request.
export const weatherApiClient = axios.create({
  baseURL: env.OPENWEATHER_BASE_URL,
  timeout: 10000,
});

weatherApiClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    appid: env.OPENWEATHER_API_KEY,
  };
  return config;
});

export default weatherApiClient;