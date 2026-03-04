import type { Request, Response } from "express";
import { shortenUrl } from "../services/urlService.js";
import { findBySlug } from "../repositories/urlRepository.js";

export const handleShortenUrl = async (req: Request, res: Response) => {
  const { original_url } = req.body ?? {};
  if (!original_url) {
    return res.status(400).json({ message: "original_url is required" });
  }

  const response = await shortenUrl(original_url);
  return res.status(201).send(response);
};

export const handleFindBySlug = async (req: Request, res: Response) => {
  const slug = req.params.slug as string;

  const response = await findBySlug(slug);
  if (response) {
    return res.redirect(302, response.original_url);
  } else {
    return res.status(404).json({ message: "URL not found" });
  }
};
