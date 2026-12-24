import { test, expect, account } from "./fixtures.js";
test("Гость переходит из каталога к регистрации", async ({ page }) => {
  await page.goto("/pigs");
  await expect(page).toHaveURL(/login$/);
  await page.getByText("Зарегистрироваться").click();
  await expect(
    page.getByRole("heading", { name: "Регистрация" }),
  ).toBeVisible();
  await page.getByLabel("Электронная почта").fill(account.email);
  await page.getByLabel("Пароль", { exact: true }).fill(account.password);
  await page.getByRole("button", { name: "Создать аккаунт" }).click();
  await expect(page).toHaveURL(/pigs$/);
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
});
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
  catalog: page,
  context,
}) => {
  const tab = await context.newPage();
  await tab.goto("/pigs");
  await tab.getByRole("button", { name: "Выйти" }).click();
  await expect(page).toHaveURL(/login$/);
  await expect(page.getByRole("article")).toHaveCount(0);
});

test("Завершение сеанса при загрузке домиков и возврат после входа", async ({
  userPage: page,
}) => {
  const { email, password } = account;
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
