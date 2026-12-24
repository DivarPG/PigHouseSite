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

test("Права владельца, другого пользователя и администратора", async (t) => {
  const a = request.agent(app),
    b = request.agent(app);
  const account = {
    email: crypto.randomUUID() + "@example.org",
    password: "test-password",
  };
  const other = { ...account, email: "b" + account.email };
  const pigs = "/api/pigs";
  const data = {
    name: "Плюша",
    color: "Белый",
    ageMonths: 4,
    weightKg: 6.5,
    description: "Любит яблоки",
  };
  t.after(async () => {
    await db.user.deleteMany({
      where: { email: { in: [account.email, other.email] } },
    });
    await db.$disconnect();
  });
  await a.get(pigs).expect(401);
  await a
    .post("/api/auth/register")
    .send({ ...account, role: "ADMIN" })
    .expect(400);
  const user = await a.post("/api/auth/register").send(account).expect(201);
  assert.equal(user.body.role, "USER");
  assert(!user.body.passwordHash);
  await b.post("/api/auth/register").send(account).expect(409);
  await b.post("/api/auth/register").send(other).expect(201);
  await a
    .post(pigs)
    .send({ ...data, ageMonths: -1 })
    .expect(400);
  for (const invalid of [
    { name: " " },
    { description: " " },
    { ageMonths: 1.5 },
    { weightKg: 0 },
    { color: "x".repeat(61) },
    { userId: user.body.id },
  ]) {
    await a
      .post(pigs)
      .send({ ...data, ...invalid })
      .expect(400);
  }
  const { body } = await a.post(pigs).send(data).expect(201);
  const path = pigs + "/" + body.id;
  await a.get(path).expect(200);
  await b.get(pigs).expect(200, []);
  await b.get(path).expect(404);
  await b.put(path).send(data).expect(404);
  await b.delete(path).expect(404);
  const house = { name: "Лужайка", description: "У пруда" };
  const place = (await a.post("/api/places").send(house).expect(201)).body;
  const url = "/api/places/" + place.id;
  await b.get("/api/places").expect(200, []);
  await b.get(url).expect(404);
  await b.put(url).send(house).expect(404);
  await b.delete(url).expect(404);
  await b
    .post(pigs)
    .send({ ...data, placeId: place.id })
    .expect(404);
  const child = await a
    .post(pigs)
    .send({ ...data, placeId: place.id })
    .expect(201);
  assert.equal((await a.get(url)).body._count.pigs, 1);
  await a.delete(url).expect(204);
  await a.get(pigs + "/" + child.body.id).expect(404);
  await a.get(path).expect(200);
  await db.user.update({
    where: { email: other.email },
    data: { role: "ADMIN" },
  });
  await b
    .put(path)
    .send({ ...data, userId: "x" })
    .expect(400);
  await b
    .put(path)
    .send({ ...data, name: "Хрюша" })
    .expect(200);
  assert.equal((await a.get(path)).body.name, "Хрюша");
  await b.delete(path).expect(204);
  await a.get(pigs).expect(200, []);
  const originalCookie = user.headers["set-cookie"][0].split(";")[0];
  await a.post("/api/auth/logout").send({}).expect(204);
  await a.get(pigs).expect(401);
  await a
    .post("/api/auth/login")
    .send({ ...account, password: "wrong-password" })
    .expect(401);
  await a.post("/api/auth/login").send(account).expect(200);
  await request(app).get(pigs).set("Cookie", originalCookie).expect(401);
  await a.get(pigs).expect(200);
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
      await db.$disconnect();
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
