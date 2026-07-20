import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";
import { connectDB } from "./config/database.js";
import { logger } from "./middleware/logger.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

import weatherRoutes from "./routes/weather.routes.js";
import forecastRoutes from "./routes/forecast.routes.js";
import locationRoutes from "./routes/location.routes.js";
import userRoutes from "./routes/user.routes.js";
import favoritesRoutes from "./routes/favorites.routes.js";

const app = express();

app.use(helmet());
app.use(cors({ origin:"https://weathervane-seven.vercel.app", credentials: true }));
app.use(express.json());
app.use(logger);

app.use(
  rateLimit({
    windowMs: env.RATE_LIMIT_WINDOW_MS,
    max: env.RATE_LIMIT_MAX,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests, please try again later" },
  })
);

app.get("/", (req, res) => {
  res.status(200).json({ success: true, message: "Weather API is running" });
});

// API routes
app.use("/api/weather", weatherRoutes);
app.use("/api/forecast", forecastRoutes);
app.use("/api/location", locationRoutes);
app.use("/api/users", userRoutes);
app.use("/api/favorites", favoritesRoutes);

app.use("/weather", weatherRoutes);
app.use("/forecast", forecastRoutes);
app.use("/location", locationRoutes);
app.use("/users", userRoutes);
app.use("/favorites", favoritesRoutes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  app.listen(env.PORT, () => {
    console.log(` Server running in ${env.NODE_ENV} mode on port ${env.PORT}`);
  });
};

startServer();

export default app;