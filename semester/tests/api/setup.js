import test from "node:test";
import request from "supertest";
import { createDatabase } from "../support/database.js";
const database = createDatabase();
process.env.DATABASE_URL = database.url;
// Приложение создаёт Prisma Client при импорте, после выбора тестовой базы.
export const { app } = await import("../../server/app.js");
export const { db } = await import("../../server/db.js");
test.after(async () => {
  await db.$disconnect();
  database.dispose();
});
export async function register(t) {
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
