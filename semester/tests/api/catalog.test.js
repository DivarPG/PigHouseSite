import test from "node:test";
import assert from "node:assert/strict";
import { db, register } from "./setup.js";
const pigs = "/api/pigs";
const data = {
  name: "Плюша",
  color: "Белый",
  ageMonths: 4,
  weightKg: 6.5,
  description: "Любит яблоки",
};
const house = { name: "Лужайка", description: "У пруда" };

test("Некорректная карточка не попадает в базу", async (t) => {
  const { client, user } = await register(t);
  for (const invalid of [
    { name: " " },
    { description: " " },
    { ageMonths: -1 },
    { ageMonths: 1.5 },
    { weightKg: 0 },
    { color: "x".repeat(61) },
    { userId: user.id },
    { placeId: " " },
  ])
    await client
      .post(pigs)
      .send({ ...data, ...invalid })
      .expect(400);
  await client.get(pigs).expect(200, []);
});

test("Другой пользователь не видит и не меняет чужие записи", async (t) => {
  const { client: owner } = await register(t);
  const { client: other } = await register(t);
  const place = (await owner.post("/api/places").send(house).expect(201)).body;
  const pig = (await owner.post(pigs).send(data).expect(201)).body;
  for (const [url, id, body] of [
    [pigs, pig.id, data],
    ["/api/places", place.id, house],
  ]) {
    const path = url + "/" + id;
    await other.get(url).expect(200, []);
    await other.get(path).expect(404);
    await other.put(path).send(body).expect(404);
    await other.delete(path).expect(404);
    await owner.get(path).expect(200);
  }
  await other
    .post(pigs)
    .send({ ...data, placeId: place.id })
    .expect(404);
});
test("При удалении домика удаляются только его обитатели", async (t) => {
  const { client } = await register(t);
  const place = (await client.post("/api/places").send(house).expect(201)).body;
  const url = "/api/places/" + place.id;
  const free = await client.post(pigs).send(data).expect(201);
  const child = await client
    .post(pigs)
    .send({ ...data, placeId: place.id })
    .expect(201);
  assert.equal((await client.get(url)).body._count.pigs, 1);
  await client.delete(url).expect(204);
  await client.get(pigs + "/" + child.body.id).expect(404);
  await client.get(pigs + "/" + free.body.id).expect(200);
});
test("ADMIN управляет домиком без передачи карточек между владельцами", async (t) => {
  const { client: owner, user } = await register(t);
  const { client: admin, account } = await register(t);
  const place = (await owner.post("/api/places").send(house).expect(201)).body;
  const other = (await admin.post("/api/places").send(house).expect(201)).body;
  await db.user.update({
    where: { email: account.email },
    data: { role: "ADMIN" },
  });
  const pig = (
    await admin
      .post(pigs)
      .send({ ...data, placeId: place.id })
      .expect(201)
  ).body;
  assert.equal(pig.userId, user.id);
  const path = pigs + "/" + pig.id;
  await admin
    .put(path)
    .send({ ...data, userId: "x" })
    .expect(400);
  await admin
    .put(path)
    .send({ ...data, placeId: other.id })
    .expect(404);
  assert.equal((await owner.get(path)).body.placeId, place.id);
  await admin
    .put(path)
    .send({ ...data, name: "Хрюша", placeId: place.id })
    .expect(200);
  assert.equal((await owner.get(path)).body.name, "Хрюша");
  await admin.delete(path).expect(204);
  await owner.get(pigs).expect(200, []);
});
