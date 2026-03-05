import "dotenv/config";
import express from "express";
import { pool } from "./db/index.js";
import { router } from "./routes/urlRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());
app.use(router);
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use(errorHandler);

try {
  await pool.query("SELECT 1");
  console.log("Connected to database successfully");
} catch (error) {
  console.error("Failed to connect to database", error);
}

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
