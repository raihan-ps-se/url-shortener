import type { Request, Response, NextFunction } from "express";
import { shortenUrl } from "../services/urlService.js";
import { findBySlug, getUrlStats } from "../repositories/urlRepository.js";
import { recordClick } from "../repositories/clickRepository.js";
import { ConflictError, ValidationError } from "../errors/error.js";

export const handleShortenUrl = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { original_url, custom_slug } = req.body ?? {};
    const error = validateUrl(original_url);

    if (!error.valid) {
      return res.status(400).send(error?.message);
    }

    const response = await shortenUrl(original_url, custom_slug);
    return res.status(201).send(response);
  } catch (err) {
    if (err instanceof ConflictError)
      return res.status(409).json({ message: err.message });
    if (err instanceof ValidationError)
      return res.status(400).json({ message: err.message });
    next(err);
  }
};

export const handleFindBySlug = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;

  const response = await findBySlug(slug);
  if (response) {
    recordClick(response.id).catch(console.error);
    return res.redirect(302, response.original_url);
  } else {
    return res.status(404).json({ message: "URL not found" });
  }
};

export const handleUrlStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const slug = req.params.slug as string;
    const response = await getUrlStats(slug);
    return res.status(200).send(response);
  } catch (err) {
    next(err);
  }
};

const validateUrl = (url: string) => {
  if (!url || url === "") {
    return { valid: false, message: "URL cannot be empty" };
  }
  try {
    const validUrl = new URL(url);
    if (validUrl.protocol !== "http:" && validUrl.protocol !== "https:") {
      return {
        valid: false,
        message: `Only http and https URLs are allowed.`,
      };
    }
  } catch (err) {
    return { valid: false, message: "Invalid URL format." };
  }

  return { valid: true };
};
