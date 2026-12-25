import { Url } from "../models/url.model.js";
import { ApiError } from "../utils/ApiError.js";
import { generateShortUrl } from "../utils/generateCode.js";

export const createShortUrl = async ({ originalUrl, customAlias }) => {
  if (customAlias) {
    const existing = await Url.findOne({ shortUrl: customAlias });
    if (existing) {
      throw new ApiError(409, `Custom alias "${customAlias}" is already taken`);
    }
    return await Url.create({
      originalUrl,
      shortUrl: customAlias,
    });
  }

  let shortUrl;
  let attempts = 0;
  const maxAttempts = 5;

  while (attempts < maxAttempts) {
    const url = generateShortUrl();
    const exists = await Url.exists({ shortUrl: url });

    if (!exists) {
      shortUrl = url;
      break;
    }
    attempts++;
  }

  if (!shortUrl) {
    throw new ApiError(
      500,
      "Could not generate a unique short URL.Try again!!",
    );
  }

  return await Url.create({
    originalUrl,
    shortUrl,
  });
};

export const getAllUrls = async () => {
  return await Url.find().sort({ createdAt: -1 });
};

export const getUrlAndIncrementClicks = async (shortUrl) => {
  const url = await Url.findOneAndUpdate(
    { shortUrl },
    { $inc: { clicks: 1 } },
    { new: true },
  );

  if (!url) {
    throw new ApiError(404, "Short URL not found");
  }

  return url;
};

export const deleteUrlById = async (id) => {
  const deleted = await Url.findByIdAndDelete(id);

  if (!deleted) {
    throw new ApiError(404, "URL not found");
  }

  return deleted;
};
