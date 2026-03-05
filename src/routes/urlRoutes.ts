import { Router } from "express";
import {
  handleShortenUrl,
  handleFindBySlug,
  handleUrlStats,
} from "../controllers/urlController.js";

export const router = Router();

router.post("/shorten", handleShortenUrl);
router.get("/stats/:slug", handleUrlStats);
router.get("/:slug", handleFindBySlug);
