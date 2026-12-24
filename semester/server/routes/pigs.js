import { Router } from "express";
import { db } from "../db.js";
import { ownerFilter, recordFilter } from "../access.js";
import { pigSchema } from "../schemas.js";

export const pigs = Router();
const include = {
  place: { select: { name: true } },
  owner: { select: { email: true } },
};

pigs.get("/", async (req, res) => {
  const items = await db.pig.findMany({
    where: ownerFilter(req.user),
    orderBy: { createdAt: "desc" },
    include,
  });
  res.json(items);
});
pigs.get("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  const pig = await db.pig.findUniqueOrThrow({ where, include });
  res.json(pig);
});

// При добавлении в домик владельцем становится хозяин домика, даже если запись создаёт ADMIN.
async function resolveOwner(user, placeId) {
  if (!placeId) return user.id;
  const place = await db.place.findUniqueOrThrow({
    where: recordFilter(user, placeId),
    select: { userId: true },
  });
  return place.userId;
}
pigs.post("/", async (req, res) => {
  const data = pigSchema.parse(req.body);
  const userId = await resolveOwner(req.user, data.placeId);
  const pig = await db.pig.create({ data: { ...data, userId }, include });
  res.status(201).json(pig);
});
pigs.put("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  const data = pigSchema.parse(req.body);
  // Перемещение между домиками не должно менять владельца карточки.
  if (data.placeId) {
    const { userId } = await db.pig.findUniqueOrThrow({
      where,
      select: { userId: true },
    });
    await db.place.findUniqueOrThrow({
      where: { id: data.placeId, userId },
      select: { id: true },
    });
  }
  const pig = await db.pig.update({ where, data, include });
  res.json(pig);
});
pigs.delete("/:id", async (req, res) => {
  const where = recordFilter(req.user, req.params.id);
  await db.pig.delete({ where });
  res.sendStatus(204);
});
