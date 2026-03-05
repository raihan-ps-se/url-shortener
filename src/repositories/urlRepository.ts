import { pool } from "../db/index.js";
import type { Url, UrlStats } from "../types/url.js";

export const createUrl = async (slug: string, original_url: string) => {
  const query =
    "INSERT INTO urls (slug, original_url) VALUES ($1, $2) RETURNING *";
  const values = [slug, original_url];
  const result = await pool.query<Url>(query, values);

  return result.rows[0] ?? null;
};

export const findBySlug = async (slug: string) => {
  const query = "SELECT * FROM urls WHERE slug = $1";
  const value = [slug];
  const result = await pool.query<Url>(query, value);

  return result.rows[0] ?? null;
};

export const getUrlStats = async (slug: string) => {
  const query = `SELECT urls.slug, urls.original_url, urls.created_at,
     COUNT(clicks.id) AS click_count 
     FROM urls 
     LEFT JOIN clicks ON clicks.url_id = urls.id
     WHERE urls.slug = $1 
     GROUP BY urls.id`;
  const value = [slug];
  const result = await pool.query<UrlStats>(query, value);
  if (result.rows[0]?.click_count)
    result.rows[0].click_count = Number(result.rows[0]?.click_count);

  return result.rows[0] ?? null;
};
