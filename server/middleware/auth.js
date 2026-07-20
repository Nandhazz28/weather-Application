import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const getTokenFromHeader = (req) => {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) return header.split(" ")[1];
  return null;
};

// Requires a valid JWT. Rejects the request if missing/invalid.
export const protect = asyncHandler(async (req, res, next) => {
  const token = getTokenFromHeader(req);
  if (!token) throw new ApiError(401, "Not authorized, no token provided");

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (!user) throw new ApiError(401, "User no longer exists");
    req.user = user;
    next();
  } catch {
    throw new ApiError(401, "Not authorized, invalid token");
  }
});

// Attaches req.user if a valid token is present, but never blocks the request.
// Useful for endpoints that behave differently for logged-in users (e.g. search history).
export const optionalAuth = asyncHandler(async (req, res, next) => {
  const token = getTokenFromHeader(req);
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    const user = await User.findById(decoded.id);
    if (user) req.user = user;
  } catch {
    // silently ignore invalid tokens for optional auth
  }
  next();
});

export default protect;