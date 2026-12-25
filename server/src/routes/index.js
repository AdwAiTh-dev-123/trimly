import { Router } from "express";
import urlRoutes from "./url.routes.js";

const router = Router();

router.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "URL Shortener API is running",
    timestamp: new Date().toISOString(),
  });
});

router.use("/urls", urlRoutes);

export default router;
