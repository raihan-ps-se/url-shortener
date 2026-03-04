import { Router } from "express";
import {
  handleShortenUrl,
  handleFindBySlug,
} from "../controllers/urlController.js";

export const router = Router();

router.post("/shorten", handleShortenUrl);
router.get("/:slug", handleFindBySlug);
