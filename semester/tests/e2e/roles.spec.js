import { test, expect, create, account, pig } from "./fixtures.js";
import { execFileSync } from "node:child_process";

test("После назначения ADMIN доступны чужие карточки и почта владельца", async ({
  page,
  request,
  database,
}) => {
  await create(request, "auth/register", account);
  const { id } = await create(request, "pigs", pig);
  const admin = "admin@example.org";
  await create(page.request, "auth/register", { ...account, email: admin });
  await page.goto("/pigs");
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
  execFileSync(process.execPath, ["server/admin.js", admin], {
    env: { ...process.env, DATABASE_URL: database.url },
  });
  await page.reload();
  await expect(page.getByRole("heading", { name: "Все хрюши" })).toBeVisible();
  const card = page.getByRole("article");
  await expect(card).toContainText(account.email);
  await card.getByLabel("Редактировать").click();
  await page.getByLabel("Окрас").fill("Пятнистый");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(card).toContainText("Пятнистый");
  const updated = await request.get("/api/pigs/" + id);
  await expect(updated).toBeOK();
  expect((await updated.json()).color).toBe("Пятнистый");
});
