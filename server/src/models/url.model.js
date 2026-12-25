import mongoose from "mongoose";

const urlSchema = new mongoose.Schema(
  {
    originalUrl: {
      type: String,
      required: [true, "Original URL is required"],
      trim: true,
    },

    shortUrl: {
      type: String,
      required: [true, "Short URL is required"],
      unique: true,
      trim: true,
    },

    clicks: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true },
);

export const Url = mongoose.model("Url", urlSchema);
