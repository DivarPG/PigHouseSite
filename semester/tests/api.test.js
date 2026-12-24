import test from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { once } from "node:events";
import { execFileSync, fork } from "node:child_process";

process.env.DATABASE_URL = "file:./api-test.db";
await import("../server/prepare.js");
execFileSync(process.execPath, [
  "node_modules/prisma/build/index.js",
  "migrate",
  "deploy",
]);
const { app } = await import("../server/app.js");
const { db } = await import("../server/db.js");

test.after(() => db.$disconnect());

const pigs = "/api/pigs";
const data = {
  name: "Плюша",
  color: "Белый",
  ageMonths: 4,
  weightKg: 6.5,
  description: "Любит яблоки",
};
const house = { name: "Лужайка", description: "У пруда" };

async function register(t) {
  const client = request.agent(app);
  const account = {
    email: crypto.randomUUID() + "@example.org",
    password: "test-password",
  };
  t.after(() => db.user.deleteMany({ where: { email: account.email } }));
  const response = await client
    .post("/api/auth/register")
    .send(account)
    .expect(201);
  return {
    client,
    account,
    user: response.body,
    cookie: response.headers["set-cookie"][0].split(";")[0],
  };
}

test("Регистрация не принимает роль и не раскрывает хеш пароля", async (t) => {
  const { client, user, account } = await register(t);
  assert.deepEqual(Object.keys(user).sort(), ["email", "id", "role"]);
  assert.equal(user.role, "USER");
  await client
    .post("/api/auth/register")
    .send({ ...account, role: "ADMIN" })
    .expect(400);
  await client
    .post("/api/auth/register")
    .send({ ...account, email: account.email.toUpperCase() })
    .expect(409);
});

test("Выход завершает только текущий сеанс", async (t) => {
  const { client, account, cookie } = await register(t);
  const second = request.agent(app);
  await second.get(pigs).expect(401);
  await second
    .post("/api/auth/login")
    .send({ ...account, password: "wrong-password" })
    .expect(401);
  await second.post("/api/auth/login").send(account).expect(200);
  await client.post("/api/auth/logout").send({}).expect(204);
  await client.get(pigs).expect(401);
  await request(app).get(pigs).set("Cookie", cookie).expect(401);
  await second.get(pigs).expect(200);
});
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

test(
  "Карточка остаётся в SQLite при полной смене процесса Express",
  { timeout: 30000 },
  async (t) => {
    const account = {
      email: crypto.randomUUID() + "@example.org",
      password: "test-password",
    };
    t.after(async () => {
      await db.user.deleteMany({ where: { email: account.email } });
    });
    async function withServer(run) {
      const child = fork("server/index.js", [], {
        env: { ...process.env, PORT: "0" },
      });
      try {
        const [port] = await once(child, "message", {
          signal: AbortSignal.timeout(10000),
        });
        return await run(request.agent("http://127.0.0.1:" + port));
      } finally {
        if (child.exitCode === null && !child.signalCode) {
          const exited = once(child, "exit");
          child.kill();
          await exited;
        }
      }
    }
    const saved = await withServer(async (client) => {
      await client.post("/api/auth/register").send(account).expect(201);
      const data = {
        name: "Плюша",
        color: "Белый",
        ageMonths: 5,
        weightKg: 6.5,
        description: "Любит яблоки",
      };
      return (await client.post("/api/pigs").send(data).expect(201)).body;
    });
    await withServer(async (client) => {
      await client.post("/api/auth/login").send(account).expect(200);
      await client.get("/api/pigs").expect(200, [saved]);
    });
  },
);
test("Ограничение размера JSON возвращает 413", async () => {
  await request(app)
    .post("/api/auth/login")
    .send({ email: "x".repeat(17000) })
    .expect(413);
});
test("POST и PUT требуют JSON", async () => {
  for (const method of ["post", "put"]) {
    await request(app)[method]("/api/pigs").send("wrong type").expect(415);
  }
});
test("Некорректный JSON возвращает 400", async () => {
  await request(app).post("/api/auth/login").type("json").send("{").expect(400);
});
test("Регистрация с завершающим слешем создаёт пользователя", async (t) => {
  const email = crypto.randomUUID() + "@example.org";
  t.after(() => db.user.deleteMany({ where: { email } }));
  const client = request.agent(app);
  const result = await client
    .post("/api/auth/register/")
    .send({ email, password: "test-password" })
    .expect(201);
  await client.get("/api/auth/me").expect(200, result.body);
});
