import { Router } from "express";
import { redirectToOriginalUrl } from "../controllers/url.controller.js";

const router = Router();

router.get("/:shortUrl", redirectToOriginalUrl);

export default router;
