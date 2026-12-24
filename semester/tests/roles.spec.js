import { test, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";

test("Пользователь видит свои записи, администратор — все", async ({
  page,
  browser,
  baseURL,
}) => {
  const email = crypto.randomUUID() + "@example.org";
  const password = "test-password";
  const name = "Плюша-" + crypto.randomUUID().slice(0, 8);
  const owner = await browser.newContext({ baseURL });
  try {
    await expect(
      await owner.request.post("/api/auth/register", {
        data: { email, password },
      }),
    ).toBeOK();
    const data = {
      name,
      color: "Розовый",
      ageMonths: 10,
      weightKg: 12,
      description: "Любит морковь",
    };
    const result = await owner.request.post("/api/pigs", { data });
    await expect(result).toBeOK();
    const { id } = await result.json();
    const admin = "admin-" + email;
    await expect(
      await page.request.post("/api/auth/register", {
        data: { email: admin, password },
      }),
    ).toBeOK();
    await page.goto("/pigs");
    await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
    execFileSync(process.execPath, ["server/admin.js", admin], {
      env: { ...process.env, DATABASE_URL: "file:./e2e.db" },
    });
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Все хрюши" }),
    ).toBeVisible();
    const card = page.getByRole("article").filter({ hasText: name });
    await expect(card).toContainText(email);
    await card.getByLabel("Редактировать").click();
    await page.getByLabel("Окрас").fill("Пятнистый");
    await page.getByRole("button", { name: "Сохранить" }).click();
    await expect(card).toContainText("Пятнистый");
    const updated = await owner.request.get("/api/pigs/" + id);
    await expect(updated).toBeOK();
    expect((await updated.json()).color).toBe("Пятнистый");
  } finally {
    await owner.close();
  }
});
