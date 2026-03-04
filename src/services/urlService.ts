import { nanoid } from "nanoid";
import { createUrl } from "../repositories/urlRepository.js";

export const shortenUrl = async (original_url: string) => {
  const slug = nanoid(10);
  const response = await createUrl(slug, original_url);
  return response;
};
