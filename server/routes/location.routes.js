import { Router } from "express";
import { searchLocation, reverseGeocodeLocation } from "../controllers/geocodeController.js";
import { validateCoordinates } from "../middleware/validate.js";
import { cacheMiddleware } from "../middleware/cache.js";

const router = Router();

router.get("/search", cacheMiddleware(3600), searchLocation);
router.get("/reverse", validateCoordinates, cacheMiddleware(3600), reverseGeocodeLocation);

export default router;