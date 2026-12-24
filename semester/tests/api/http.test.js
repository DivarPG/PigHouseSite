import test from "node:test";
import request from "supertest";
import { app } from "./setup.js";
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
