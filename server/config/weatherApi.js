import axios from "axios";
import { env } from "./env.js";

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