import * as urlService from "../services/url.service.js";

export const createUrl = async (req, res) => {
  const { originalUrl, customAlias } = req.body;
  const url = await urlService.createShortUrl({ originalUrl, customAlias });

  const baseUrl = `${req.protocol}://${req.get("host")}`;

  res.status(201).json({
    success: true,
    data: {
      ...url.toObject(),
      shortUrl: `${baseUrl}/${url.shortUrl}`,
    },
  });
};

export const listUrls = async (req, res) => {
  const urls = await urlService.getAllUrls();
  const baseUrl = `${req.protocol}://${req.get("host")}`;

  const data = urls.map((url) => ({
    ...url.toObject(),
    shortUrl: `${baseUrl}/${url.shortUrl}`,
  }));

  res.status(200).json({
    success: true,
    count: data.length,
    data,
  });
};

export const deleteUrl = async (req, res) => {
  await urlService.deleteUrlById(req.params.id);

  res.status(200).json({
    success: true,
    message: "URL deleted successfully",
  });
};

export const redirectToOriginalUrl = async (req, res) => {
  const { shortUrl } = req.params;
  const url = await urlService.getUrlAndIncrementClicks(shortUrl);

  res.redirect(302, url.originalUrl);
};
