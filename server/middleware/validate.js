import { ApiError } from "../utils/apiError.js";

const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

const fail = (errors) => {
  throw new ApiError(400, "Validation failed", errors);
};

export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;
  const errors = [];

  if (!name || name.trim().length < 2) errors.push("Name must be at least 2 characters");
  if (!email || !EMAIL_REGEX.test(email)) errors.push("A valid email is required");
  if (!password || password.length < 6) errors.push("Password must be at least 6 characters");

  if (errors.length) return fail(errors);
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const errors = [];

  if (!email || !EMAIL_REGEX.test(email)) errors.push("A valid email is required");
  if (!password) errors.push("Password is required");

  if (errors.length) return fail(errors);
  next();
};

export const validateCoordinates = (req, res, next) => {
  const { lat, lon } = req.query;
  const errors = [];

  if (lat === undefined || lon === undefined) {
    errors.push("lat and lon query parameters are required");
  } else {
    const latNum = Number(lat);
    const lonNum = Number(lon);
    if (Number.isNaN(latNum) || latNum < -90 || latNum > 90) errors.push("lat must be between -90 and 90");
    if (Number.isNaN(lonNum) || lonNum < -180 || lonNum > 180) errors.push("lon must be between -180 and 180");
  }

  if (errors.length) return fail(errors);
  next();
};

export const validateFavorite = (req, res, next) => {
  const { cityName, lat, lon } = req.body;
  const errors = [];

  if (!cityName || !cityName.trim()) errors.push("cityName is required");
  if (lat === undefined || lon === undefined) errors.push("lat and lon are required");

  if (errors.length) return fail(errors);
  next();
};

export default validateRegister;