import { FavoriteCity } from "../models/FavoriteCity.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

// GET /api/favorites
export const getFavorites = asyncHandler(async (req, res) => {
  const favorites = await FavoriteCity.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.status(200).json({ success: true, data: favorites });
});

// POST /api/favorites
export const addFavorite = asyncHandler(async (req, res) => {
  const { cityName, country, state, lat, lon } = req.body;

  const exists = await FavoriteCity.findOne({ user: req.user._id, lat, lon });
  if (exists) throw new ApiError(409, "City is already in favorites");

  const favorite = await FavoriteCity.create({
    user: req.user._id,
    cityName,
    country,
    state,
    lat,
    lon,
  });

  res.status(201).json({ success: true, data: favorite });
});

export const removeFavorite = asyncHandler(async (req, res) => {
  const favorite = await FavoriteCity.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!favorite) throw new ApiError(404, "Favorite city not found");
  res.status(200).json({ success: true, message: "Removed from favorites" });
});

export default { getFavorites, addFavorite, removeFavorite };