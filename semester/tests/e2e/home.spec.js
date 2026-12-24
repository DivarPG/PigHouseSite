import { test, expect, account } from "./fixtures.js";
test("Выбор темы сохраняется после перезагрузки", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/login");
  const toggle = page.getByRole("button", { name: "Переключить тему" });
  await toggle.click();
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveClass("dark-mode");
  await page.getByRole("link", { name: "Хрюшин дом", exact: true }).click();

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});
test("Карусель циклически переключается в обе стороны", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Предыдущий слайд").click();
  await expect(page.getByText("Долгая дружба")).toBeVisible();
  await page.getByLabel("Следующий слайд").click();
  await expect(page.getByText("Умницы")).toBeVisible();
});
test("Ответ в FAQ можно открыть и закрыть", async ({ page }) => {
  await page.goto("/");
  const question = page.getByText("Чем кормить хрюшу?");
  await question.click();
  await expect(page.locator("details[open] p")).toBeVisible();
  await question.click();
  await expect(page.locator("details[open]")).toHaveCount(0);
});
test("Цвет хрюши соответствует теме сайта", async ({ page }, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Всё о хрюшах" }),
  ).toBeVisible();
  const face = page.locator(".intro .pig-art ellipse").first();
  await expect(face).toHaveCSS("fill", "rgb(255, 218, 217)");
  await page.getByLabel("Переключить тему").click();
  await expect(face).toHaveCSS("fill", "rgb(115, 51, 54)");
  await page.screenshot({ path: info.outputPath("home.png") });
});
test("После регистрации из главной открывается выбранный раздел", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Домики" }).click();
  await expect(page).toHaveURL(/login$/);
  await page.getByText("Зарегистрироваться").click();
  await expect(
    page.getByRole("heading", { name: "Регистрация" }),
  ).toBeVisible();
  await page.getByLabel("Электронная почта").fill(account.email);
  await page.getByLabel("Пароль", { exact: true }).fill(account.password);
  await page.getByText("Создать аккаунт").click();
  await expect(page).toHaveURL(/places$/);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Всё о хрюшах" }),
  ).toBeVisible();
  await page.getByText("Смотреть хрюш").click();
  await expect(page).toHaveURL(/pigs$/);
});
