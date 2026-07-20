import { User } from "../models/User.js";
import { SearchHistory } from "../models/SearchHistory.js";
import { generateToken } from "../utils/generateToken.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/apiError.js";

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  unit: user.unit,
  theme: user.theme,
});

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "An account with this email already exists");

  const user = await User.create({ name, email, password });
  const token = generateToken(user._id);

  res.status(201).json({ success: true, data: { user: sanitizeUser(user), token } });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  const token = generateToken(user._id);
  res.status(200).json({ success: true, data: { user: sanitizeUser(user), token } });
});

export const getProfile = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: sanitizeUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { name, unit, theme } = req.body;

  if (name !== undefined) req.user.name = name;
  if (unit !== undefined) req.user.unit = unit;
  if (theme !== undefined) req.user.theme = theme;

  await req.user.save();
  res.status(200).json({ success: true, data: sanitizeUser(req.user) });
});

export const getSearchHistory = asyncHandler(async (req, res) => {
  const history = await SearchHistory.find({ user: req.user._id })
    .sort({ createdAt: -1 })
    .limit(20);

  res.status(200).json({ success: true, data: history });
});

export const clearSearchHistory = asyncHandler(async (req, res) => {
  await SearchHistory.deleteMany({ user: req.user._id });
  res.status(200).json({ success: true, message: "Search history cleared" });
});

export const deleteSearchHistoryItem = asyncHandler(async (req, res) => {
  const item = await SearchHistory.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!item) throw new ApiError(404, "History item not found");
  res.status(200).json({ success: true, message: "History item removed" });
});

export default {
  registerUser,
  loginUser,
  getProfile,
  updateProfile,
  getSearchHistory,
  clearSearchHistory,
  deleteSearchHistoryItem,
};