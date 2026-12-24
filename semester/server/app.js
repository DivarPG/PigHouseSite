import express from "express";
import cookieParser from "cookie-parser";
import { resolve } from "node:path";
import { z } from "zod";
import { auth, protect, db } from "./auth.js";

export const app = express();
app.use(express.json({ limit: "16kb" }), cookieParser());
app.use("/api", (req, res, next) => {
  res.set("Cache-Control", "no-store");
  if (req.method === "POST" && !req.is("application/json"))
    return res.status(415).json({ error: "Ожидается JSON" });
  next();
});
app.use("/api/auth", auth);
const pigs = express.Router();
app.use("/api/pigs", protect, pigs);
const text = (max) => z.string().trim().min(1).max(max);
const schema = z.strictObject({
  distinctiveMark: z.string().trim().max(120).optional(),
  placeId: z.string().min(1).nullable().optional(),
  name: text(60),
  color: text(60),
  description: text(500),
  ageMonths: z.number().int().min(0).max(360),
  weightKg: z.number().min(0.1).max(1000),
});
const scope = (user) => (user.role === "ADMIN" ? {} : { userId: user.id });
const target = (req) => ({ id: req.params.id, ...scope(req.user) });
const places = express.Router();
app.use("/api/places", protect, places);
const placeSchema = z.strictObject({ name: text(60), description: text(500) });
const placeInfo = {
  _count: { select: { pigs: true } },
  owner: { select: { email: true } },
};
places.get("/", async (req, res) =>
  res.json(
    await db.place.findMany({
      where: scope(req.user),
      include: placeInfo,
      orderBy: { name: "asc" },
    }),
  ),
);
places.get("/:id", async (req, res) =>
  res.json(
    await db.place.findUniqueOrThrow({
      where: target(req),
      include: placeInfo,
    }),
  ),
);
places.post("/", async (req, res) =>
  res
    .status(201)
    .json(
      await db.place.create({
        data: { ...placeSchema.parse(req.body), userId: req.user.id },
        include: placeInfo,
      }),
    ),
);
places.put("/:id", async (req, res) =>
  res.json(
    await db.place.update({
      where: target(req),
      data: placeSchema.parse(req.body),
      include: placeInfo,
    }),
  ),
);
places.delete("/:id", async (req, res) => {
  await db.place.delete({ where: target(req) });
  res.sendStatus(204);
});
const include = {
  place: { select: { name: true } },
  owner: { select: { email: true } },
};
pigs.get("/", async (req, res) => {
  res.json(
    await db.pig.findMany({
      where: scope(req.user),
      include,
      orderBy: { createdAt: "desc" },
    }),
  );
});
pigs.get("/:id", async (req, res) =>
  res.json(await db.pig.findUniqueOrThrow({ where: target(req), include })),
);
pigs.post("/", async (req, res) => {
  const data = schema.parse(req.body);
  const userId = data.placeId
    ? (
        await db.place.findUniqueOrThrow({
          where: { id: data.placeId, ...scope(req.user) },
        })
      ).userId
    : req.user.id;
  res
    .status(201)
    .json(await db.pig.create({ data: { ...data, userId }, include }));
});
pigs.put("/:id", async (req, res) => {
  const data = schema.parse(req.body);
  if (data.placeId) {
    const pig = await db.pig.findUniqueOrThrow({ where: target(req) });
    await db.place.findUniqueOrThrow({
      where: { id: data.placeId, userId: pig.userId },
    });
  }
  res.json(
    await db.pig.update({
      where: target(req),
      data,
      include,
    }),
  );
});
pigs.delete("/:id", async (req, res) => {
  await db.pig.delete({ where: target(req) });
  res.sendStatus(204);
});
app.use("/api", (_, res) =>
  res.status(404).json({ error: "Нет такого маршрута" }),
);
app.use(express.static("dist"));
app.get("/{*path}", (_, res) => res.sendFile(resolve("dist/index.html")));
app.use((err, req, res, next) => {
  if (err.code === "P2002")
    return res.status(409).json({ error: "Почта уже зарегистрирована" });
  if (err.code === "P2025")
    return res.status(404).json({ error: "Запись не найдена" });
  if (err instanceof z.ZodError || err.status === 400 || err.status === 413)
    return res.status(400).json({ error: "Проверьте введённые данные" });
  console.error(err);
  res.status(500).json({ error: "Ошибка сервера" });
});
