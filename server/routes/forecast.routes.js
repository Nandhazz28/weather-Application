import { Router } from "express";
import { getForecastData } from "../controllers/forecastController.js";
import { cacheMiddleware } from "../middleware/cache.js";

const router = Router();

router.get("/", cacheMiddleware(900), getForecastData);

export default router;