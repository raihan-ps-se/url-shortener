import { nanoid } from "nanoid";
import { createUrl, findBySlug } from "../repositories/urlRepository.js";
import { ConflictError, ValidationError } from "../errors/error.js";

export const shortenUrl = async (
  original_url: string,
  custom_slug?: string,
) => {
  let slug: string;
  if (custom_slug) {
    validateCustomSlug(custom_slug);
    slug = custom_slug;
    const response = await findBySlug(slug);
    if (response) {
      throw new ConflictError(
        `Custom url ${slug} exists. Try again with different url.`,
      );
    }
  } else {
    slug = nanoid(10);
  }

  const response = await createUrl(slug, original_url);
  return response;
};

const validateCustomSlug = (slug: string) => {
  const slugRegex = /^[A-Za-z0-9-]+$/;
  const isValidSlug = (value: string) => slugRegex.test(value);

  if (!isValidSlug(slug)) {
    throw new ValidationError("Invalid slug.");
  }
};
