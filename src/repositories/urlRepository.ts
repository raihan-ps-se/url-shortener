import { pool } from "../db/index.js";
import type { Url } from "../types/url.js";

export const createUrl = async (slug: string, original_url: string) => {
  const query =
    "INSERT INTO urls (slug, original_url) VALUES ($1, $2) RETURNING *";
  const values = [slug, original_url];
  const result = await pool.query<Url>(query, values);

  return result.rows[0] ?? null;
};

export const findBySlug = async (slug: string) => {
  const query = "SELECT * FROM urls WHERE slug = $1";
  const values = [slug];
  const result = await pool.query<Url>(query, values);

  return result.rows[0] ?? null;
};
