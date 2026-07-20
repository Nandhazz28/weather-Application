import { Router } from "express";
import {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getSearchHistory,
  clearSearchHistory,
  deleteSearchHistoryItem,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";
import { validateRegister, validateLogin } from "../middleware/validate.js";

const router = Router();

router.post("/register", validateRegister, registerUser);
router.post("/login", validateLogin, loginUser);

router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

router.get("/history", protect, getSearchHistory);
router.delete("/history", protect, clearSearchHistory);
router.delete("/history/:id", protect, deleteSearchHistoryItem);

export default router;