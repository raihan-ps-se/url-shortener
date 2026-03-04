import "dotenv/config";
import express from "express";
import { pool } from "./db/index.js";

const app = express();

app.use(express.json());
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});

try {
  await pool.connect();
  console.log("Connected to database successfully");
} catch (error) {
  console.error("Failed to connect to database", error);
}
