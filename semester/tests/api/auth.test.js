import test from "node:test";
import request from "supertest";
import assert from "node:assert/strict";
import { app, db, register } from "./setup.js";
const pigs = "/api/pigs";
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
