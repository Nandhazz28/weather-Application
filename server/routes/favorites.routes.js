import { Router } from "express";
import { getFavorites, addFavorite, removeFavorite } from "../controllers/favoritesController.js";
import { protect } from "../middleware/auth.js";
import { validateFavorite } from "../middleware/validate.js";

const router = Router();

router.get("/", protect, getFavorites);
router.post("/", protect, validateFavorite, addFavorite);
router.delete("/:id", protect, removeFavorite);

export default router;