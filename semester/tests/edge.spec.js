import { test, expect } from "@playwright/test";

async function openCatalog(page) {
  const email = crypto.randomUUID() + "@example.org";
  await expect(
    await page.request.post("/api/auth/register", {
      data: { email, password: "test-password" },
    }),
  ).toBeOK();
  await expect(
    await page.request.post("/api/pigs", {
      data: {
        name: "Яша",
        color: "Белый",
        description: "Любит яблоки",
        ageMonths: 4,
        weightKg: 6.5,
      },
    }),
  ).toBeOK();
  await page.goto("/pigs");
  await expect(page.getByRole("article")).toContainText("Яша");
}
test("Повторная проверка сеанса после обрыва сети", async ({ page }) => {
  await page.route("**/api/auth/me", (route) => route.abort(), { times: 1 });
  await page.goto("/pigs");
  await expect(page.getByRole("alert")).toContainText(
    "Не удалось проверить сеанс",
  );
  await page.getByRole("button", { name: "Повторить" }).click();
  await expect(page).toHaveURL(/login$/);
});
test("После выхода в другой вкладке каталог закрывается", async ({
  page,
  context,
}) => {
  await openCatalog(page);
  const tab = await context.newPage();
  await tab.goto("/pigs");
  await tab.getByRole("button", { name: "Выйти" }).click();
  await expect(page).toHaveURL(/login$/);
  await expect(page.getByRole("article")).toHaveCount(0);
});
test("Поиск отсчитывает 500 мс с последнего ввода", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-01-10T10:00:00Z") });
  await openCatalog(page);
  await page.clock.pauseAt(new Date("2026-01-10T10:01:00Z"));
  const search = page.getByLabel("Поиск");
  await search.fill("нет");
  await page.clock.runFor(300);
  await search.fill("другое");
  await page.clock.runFor(499);
  await expect(page.getByRole("article")).toHaveCount(1);
  await page.clock.runFor(1);
  await expect(page.getByText("Ничего не найдено")).toBeVisible();
});
test("Узкий экран, ошибки ввода и сохранение формы при сбое", async ({
  page,
}, info) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await openCatalog(page);
  const fits = () =>
    page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
  expect(await fits()).toBe(true);
  await page.screenshot({ path: info.outputPath("catalog.png") });
  await page.getByLabel("Редактировать").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(
    true,
  );
  await page.screenshot({ path: info.outputPath("editor.png") });
  const age = page.getByLabel("Возраст, мес.");
  await age.fill("-1");
  await page.getByText("Сохранить").click();
  expect(await age.evaluate((el) => el.validity.rangeUnderflow)).toBe(true);
  await age.fill("12");
  await page.getByLabel("Описание").fill("   ");
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("alert")).toContainText("Добавьте описание");
  await page.getByLabel("Описание").fill("Новое описание");
  await page.route("**/api/pigs/*", (route) => route.abort(), { times: 1 });
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("alert")).toContainText("Нет связи");
  await expect(age).toHaveValue("12");
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("article")).toContainText("Новое описание");
});
test("Завершение сеанса при загрузке домиков и возврат после входа", async ({
  page,
}) => {
  const email = crypto.randomUUID() + "@example.org";
  const password = "test-password";
  await expect(
    await page.request.post("/api/auth/register", {
      data: { email, password },
    }),
  ).toBeOK();
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Выйти" })).toBeVisible();
  await expect(
    await page.request.post("/api/auth/logout", { data: {} }),
  ).toBeOK();
  await page.getByRole("link", { name: "Домики" }).click();
  await expect(page).toHaveURL(/login$/);
  await page.getByLabel("Электронная почта").fill(email);
  await page.getByLabel("Пароль", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Войти", exact: true }).click();
  await expect(page).toHaveURL(/places$/);
  await expect(page.getByText("Пока нет домиков")).toBeVisible();
});
