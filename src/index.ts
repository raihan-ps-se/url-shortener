import "dotenv/config";
import express from "express";
import { readFileSync } from "fs";
import { pool } from "./db/index.js";
import { router } from "./routes/urlRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.get("/", (req, res) => {
  res.setHeader("Content-Type", "text/html");
  res.send(readFileSync(process.cwd() + "/public/index.html", "utf-8"));
});
app.use(express.json());
app.use(router);
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});
app.use(errorHandler);

async function main() {
  try {
    await pool.query("SELECT 1");
    console.log("Connected to database successfully");
  } catch (error) {
    console.error("Failed to connect to database", error);
    process.exit(1);
  }

  app.listen(process.env.PORT || 3000, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
  });
}

main();
