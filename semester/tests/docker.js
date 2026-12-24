import { execFileSync } from "node:child_process";
import { chromium, expect } from "@playwright/test";
const project = "pig-test-" + crypto.randomUUID();
const compose = (...args) =>
  execFileSync("docker", ["compose", "-p", project, ...args], {
    stdio: "inherit",
    env: { ...process.env, PORT: "4191" },
  });
const account = { email: "demo@example.org", password: crypto.randomUUID() };
const baseURL = "http://127.0.0.1:4191";
const browser = await chromium.launch({ headless: false });
try {
  compose("up", "--build", "-d", "--wait");
  const page = await browser.newPage({ baseURL });
  await page.goto("/pigs");
  await expect(
    page.getByRole("heading", { name: "Вход в аккаунт" }),
  ).toBeVisible();
  const api = page.request;
  await expect(
    await api.post("/api/auth/register", { data: account }),
  ).toBeOK();
  const data = {
    name: "Плюша",
    color: "Белый",
    ageMonths: 4,
    weightKg: 6.5,
    description: "Любит яблоки",
  };
  const res = await api.post("/api/pigs", { data });
  await expect(res).toBeOK();
  const pig = await res.json();
  async function verify() {
    await expect(await api.post("/api/auth/login", { data: account })).toBeOK();
    expect(await (await api.get("/api/pigs")).json()).toEqual([pig]);
    await page.goto("/pigs");
    await expect(page.getByRole("article")).toContainText(data.name);
  }
  compose("restart", "app");
  compose("up", "-d", "--wait");
  await verify();
  console.log("Карточка сохранена после перезапуска");
  compose("up", "--build", "--force-recreate", "-d", "--wait");
  await verify();
  console.log("Карточка сохранена после пересборки и пересоздания");
} finally {
  await browser.close();
  compose("down", "--volumes", "--rmi", "local");
}
