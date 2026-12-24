import { test, expect } from "@playwright/test";
test("От регистрации до удаления карточки", async ({ page }) => {
  const email = crypto.randomUUID() + "@example.org";
  const field = (name) => page.getByLabel(name, { exact: true });
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  const cards = page.getByRole("article");
  async function credentials() {
    await field("Электронная почта").fill(email);
    await field("Пароль").fill("test-password");
  }
  await page.goto("/pigs");
  await expect(page).toHaveURL(/login$/);
  await page.getByText("Зарегистрироваться").click();
  await expect(
    page.getByRole("heading", { name: "Регистрация" }),
  ).toBeVisible();
  await credentials();
  await click("Создать аккаунт");
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
  for (const [name, color] of [
    ["Ася", "Белый"],
    ["Яша", "Розовый"],
  ]) {
    await click("Добавить хрюшу");
    await field("Кличка").fill(name);
    await field("Окрас").fill(color);
    await field("Возраст, мес.").fill("4");
    await field("Вес, кг").fill("8");
    await field("Описание").fill("Любит яблоки");
    await click("Сохранить");
    await expect(cards.filter({ hasText: name })).toBeVisible();
  }
  await expect(cards.first()).toContainText("Яша");
  await field("Сортировка").selectOption("name");
  await expect(cards.first()).toContainText("Ася");
  await field("Поиск").fill("бЕЛЫЙ");
  await expect(cards).toHaveCount(2);
  await expect(cards).toHaveCount(1);
  await field("Поиск").fill("нет совпадения");
  await expect(page.getByText("Ничего не найдено")).toBeVisible();
  await field("Поиск").fill("яША");
  await expect(cards).toHaveCount(1);
  await click("Редактировать");
  await expect(field("Кличка")).toHaveValue("Яша");
  await field("Кличка").fill("Бублик");
  await click("Отменить");
  await expect(cards).toContainText("Яша");
  await click("Редактировать");
  await field("Кличка").fill("Бублик");
  await click("Сохранить");
  await expect(cards).toHaveCount(2);
  await click("Выйти");
  await expect(
    page.getByRole("heading", { name: "Вход в аккаунт" }),
  ).toBeVisible();
  await credentials();
  await click("Войти");
  const item = cards.filter({ hasText: "Бублик" });
  await item.getByLabel("Удалить").click();
  await click("Отменить");
  await item.getByLabel("Удалить").click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Удалить" })
    .click();
  await expect(cards).toHaveCount(1);
  await page.reload();
  await expect(cards).toHaveCount(1);
  await expect(cards).toContainText("Ася");
});
