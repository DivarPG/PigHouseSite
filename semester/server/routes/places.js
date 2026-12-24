import { Router } from "express";
import { db } from "../db.js";
import { ownerFilter, recordFilter } from "../access.js";
import { placeSchema } from "../schemas.js";

export const places = Router();
const include = {
  _count: { select: { pigs: true } },
  owner: { select: { email: true } },
};

places.get("/", async (req, res) => {
  const items = await db.place.findMany({
    where: ownerFilter(req.user),
    orderBy: { name: "asc" },
    include,
  });
  res.json(items);
});
places.get("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  const place = await db.place.findUniqueOrThrow({ where, include });
  res.json(place);
});
places.post("/", async (req, res) => {
  const data = placeSchema.parse(req.body);
  const place = await db.place.create({
    data: { ...data, userId: req.user.id },
    include,
  });
  res.status(201).json(place);
});
places.put("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  const data = placeSchema.parse(req.body);
  const place = await db.place.update({ where, data, include });
  res.json(place);
});
places.delete("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  await db.place.delete({ where });
  res.sendStatus(204);
});
