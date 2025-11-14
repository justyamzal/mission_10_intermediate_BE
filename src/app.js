// src/app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { config } from "./config/index.js";
import routes from "./routes/index.js";

const app = express();

// Middleware global
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Health check
app.get("/", (req, res) => {
  res.json({ message: "API running...", env: config.db.database });
});

// Prefix semua route ke /api
app.use("/api", routes);

// Error handler global
app.use((err, req, res, next) => {
  console.error("Global error handler:", err);
  res
    .status(err.status || 500)
    .json({ message: err.message || "Internal server error" });
});

app.listen(config.port || 4000, () => {
  console.log(`Server running at http://localhost:${config.port || 4000}`);
});
