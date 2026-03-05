import { pool } from "../db/index.js";
import type { Click } from "../types/clicks.js";

export const recordClick = async (url_id: number) => {
  const query = "INSERT INTO clicks (url_id) VALUES ($1)";
  const value = [url_id];

  const result = await pool.query<Click>(query, value);
};
