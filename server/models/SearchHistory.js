import mongoose from "mongoose";

const searchHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    cityName: { type: String, required: true, trim: true },
    country: { type: String, trim: true },
    lat: { type: Number, required: true },
    lon: { type: Number, required: true },
  },
  { timestamps: true }
);

searchHistorySchema.index({ user: 1, createdAt: -1 });

export const SearchHistory = mongoose.model("SearchHistory", searchHistorySchema);

export default SearchHistory;