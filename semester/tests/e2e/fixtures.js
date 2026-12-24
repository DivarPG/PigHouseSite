import { test as base, expect } from "@playwright/test";
import { createDatabase } from "../support/database.js";
import { withServer } from "../support/server.js";

export { expect };
export const account = { email: "user@example.org", password: "test-password" };
export const pig = {
  name: "Яша",
  color: "Белый",
  ageMonths: 4,
  weightKg: 6.5,
  description: "Любит яблоки",
};

export async function create(request, path, data) {
  const response = await request.post("/api/" + path, { data });
  await expect(response).toBeOK();
  expect(response.status()).toBe(201);
  return response.json();
}

export const test = base.extend({
  // Миграции выполняются один раз для процесса. В шаблон данные не записываются.
  template: [
    async ({}, use) => {
      const template = createDatabase();
      try {
        await use(template);
      } finally {
        template.dispose();
      }
    },
    { scope: "worker" },
  ],
  database: async ({ template }, use) => {
    const database = createDatabase(template);
    try {
      await use(database);
    } finally {
      database.dispose();
    }
  },
  baseURL: async ({ database }, use) => {
    await withServer(database, use);
  },
  userPage: async ({ page }, use) => {
    await create(page.request, "auth/register", account);
    await use(page);
  },
  catalog: async ({ userPage }, use) => {
    await create(userPage.request, "pigs", pig);
    await userPage.goto("/pigs");
    await expect(userPage.getByRole("article")).toContainText(pig.name);
    await use(userPage);
  },
});
