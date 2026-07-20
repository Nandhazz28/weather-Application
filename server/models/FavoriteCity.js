import mongoose from "mongoose";

const favoriteCitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cityName: { type: String, required: true, trim: true },
    country: { type: String, trim: true },
    state: { type: String, trim: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  { timestamps: true }
);

favoriteCitySchema.index({ user: 1, lat: 1, lon: 1 }, { unique: true });

export const FavoriteCity = mongoose.model("FavoriteCity", favoriteCitySchema);

export default FavoriteCity;