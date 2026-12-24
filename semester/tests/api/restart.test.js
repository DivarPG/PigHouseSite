import test from "node:test";
import request from "supertest";
import { withServer } from "../support/server.js";
import { createDatabase } from "../support/database.js";
test(
  "Карточка сохраняется после перезапуска Express",
  { timeout: 30000 },
  async (t) => {
    const database = createDatabase();
    t.after(database.dispose);
    const account = { email: "owner@example.org", password: "test-password" };
    const saved = await withServer(database, async (url) => {
      const client = request.agent(url);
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
    await withServer(database, async (url) => {
      const client = request.agent(url);
      await client.post("/api/auth/login").send(account).expect(200);
      await client.get("/api/pigs").expect(200, [saved]);
    });
  },
);
