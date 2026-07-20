import { Router } from "express";
import { getWeather } from "../controllers/weatherController.js";
import { getAirQualityData } from "../controllers/airQualityController.js";
import { optionalAuth } from "../middleware/auth.js";
import { cacheMiddleware } from "../middleware/cache.js";
import { validateCoordinates } from "../middleware/validate.js";

const router = Router();

router.get("/current", optionalAuth, cacheMiddleware(600), getWeather);
router.get("/air-quality", validateCoordinates, cacheMiddleware(600), getAirQualityData);

export default router;