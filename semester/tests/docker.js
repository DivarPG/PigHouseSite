import test from "node:test";
import { execFileSync } from "node:child_process";
import { chromium, expect } from "@playwright/test";

function startProject(t) {
  const project = "pig-test-" + crypto.randomUUID();
  function compose(...args) {
    return execFileSync("docker", ["compose", "-p", project, ...args], {
      env: { ...process.env, PORT: "0" },
      encoding: "utf8",
      stdio: ["ignore", "pipe", "inherit"],
    }).trim();
  }
  t.after(() => {
    compose("down", "--volumes", "--rmi", "local");
  });
  compose("up", "--build", "-d", "--wait");
  return {
    url: () => "http://" + compose("port", "app", "3000"),
    restart() {
      compose("restart", "app");
      compose("up", "-d", "--wait");
    },
    rebuild() {
      compose("up", "--build", "--force-recreate", "-d", "--wait");
    },
  };
}

async function checkPersistence(t, change) {
  const project = startProject(t);
  const browser = await chromium.launch({ headless: false });
  t.after(() => browser.close());
  const page = await browser.newPage();
  const account = { email: "demo@example.org", password: crypto.randomUUID() };
  const data = {
    name: "Плюша",
    color: "Белый",
    ageMonths: 4,
    weightKg: 6.5,
    description: "Любит яблоки",
  };
  const url = project.url();
  await page.goto(url + "/pigs");
  await expect(
    page.getByRole("heading", { name: "Вход в аккаунт" }),
  ).toBeVisible();
  const api = page.request;
  await expect(
    await api.post(url + "/api/auth/register", { data: account }),
  ).toBeOK();
  const created = await api.post(url + "/api/pigs", { data });
  await expect(created).toBeOK();
  const pig = await created.json();

  change(project);

  // При пересоздании Docker может назначить другой порт.
  const current = project.url();
  await expect(
    await api.post(current + "/api/auth/login", { data: account }),
  ).toBeOK();
  const list = await api.get(current + "/api/pigs");
  await expect(list).toBeOK();
  expect(await list.json()).toEqual([pig]);
  await page.goto(current + "/pigs");
  await expect(page.getByRole("article")).toContainText(data.name);
}

test("Данные сохраняются при перезапуске контейнера", (t) =>
  checkPersistence(t, (project) => project.restart()));
test("Данные сохраняются при пересборке и замене контейнера", (t) =>
  checkPersistence(t, (project) => project.rebuild()));
