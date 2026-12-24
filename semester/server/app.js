import express from "express";
import cookieParser from "cookie-parser";
import { resolve } from "node:path";
import { handleError, requireJson } from "./middleware/http.js";
import { protect } from "./sessions.js";
import { auth } from "./routes/auth.js";
import { places } from "./routes/places.js";
import { pigs } from "./routes/pigs.js";

export const app = express();
app.use("/api", requireJson, express.json({ limit: "16kb" }), cookieParser());
app.use("/api/auth", auth);
app.use("/api/places", protect, places);
app.use("/api/pigs", protect, pigs);
app.use("/api", (_, res) =>
  res.status(404).json({ error: "Нет такого маршрута" }),
);
app.use(express.static("dist"));
app.get("/{*path}", (_, res) => res.sendFile(resolve("dist/index.html")));
app.use(handleError);
