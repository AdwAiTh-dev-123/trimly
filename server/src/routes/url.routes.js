import { Router } from "express";
import {
  createUrl,
  deleteUrl,
  listUrls,
} from "../controllers/url.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { validateCreateUrl } from "../validators/url.validator.js";

const router = Router();

router.post("/", validate(validateCreateUrl), createUrl);
router.get("/", listUrls);
router.delete("/:id", deleteUrl);

export default router;
