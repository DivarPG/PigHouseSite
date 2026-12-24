import { test, expect } from "@playwright/test";
test("Темы, карусель и вопросы", async ({ page }, info) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/login");
  const toggle = page.getByRole("button", { name: "Переключить тему" });
  await toggle.click();
  await page.reload();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveClass("dark-mode");
  await page.getByRole("link", { name: "Хрюшин дом", exact: true }).click();
  await page.getByLabel("Предыдущий слайд").click();
  await expect(page.getByText("Долгая дружба")).toBeVisible();
  await page.getByLabel("Следующий слайд").click();
  await expect(page.getByText("Умницы")).toBeVisible();
  await page.getByText("Чем кормить хрюшу?").click();
  await expect(page.locator("details[open] p")).toBeVisible();
  await page.screenshot({ path: info.outputPath("dark.png"), fullPage: true });
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
});
test("Домик, особая примета и удаление с подтверждением", async ({ page }) => {
  await page.request.post("/api/auth/register", {
    data: {
      email: crypto.randomUUID() + "@example.org",
      password: "test-password",
    },
  });
  await page.goto("/places");
  const click = (name) => page.getByText(name, { exact: true }).first().click();
  const fill = (name, value) =>
    page.getByLabel(name, { exact: true }).fill(value);
  await click("Добавить домик");
  await fill("Название", "Полянка");
  await fill("Описание", "У озера");
  await click("Сохранить");
  await click("Редактировать");
  await fill("Название", "Лужайка");
  await click("Сохранить");
  await click("Лужайка");
  await click("Добавить хрюшу");
  await fill("Кличка", "Буся");
  await fill("Окрас", "Белый");
  await fill("Возраст, мес.", "5");
  await fill("Вес, кг", "8");
  await fill("Особая примета", "Пятно на ушке");
  await fill("Описание", "Любит яблоки");
  await click("Сохранить");
  await click("Буся");
  await page.reload();
  await expect(page.getByText(/Особая примета — Пятно/)).toBeVisible();
  await click("Домики");
  await click("Удалить");
  await expect(page.getByRole("dialog")).toContainText("Количество хрюш — 1");
  await click("Отменить");
  await click("Удалить");
  await page.getByRole("dialog").getByText("Удалить", { exact: true }).click();
  await expect(page.getByText("Пока нет домиков")).toBeVisible();
  await click("Хрюши");
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
});

test("Главная доступна гостю, вход возвращает к домикам", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Всё о хрюшах" }),
  ).toBeVisible();
  const face = page.locator(".intro .pig-art ellipse").first();
  await expect(face).toHaveCSS("fill", "rgb(255, 218, 217)");
  await page.getByLabel("Переключить тему").click();
  await expect(face).toHaveCSS("fill", "rgb(115, 51, 54)");
  await page.screenshot({ path: info.outputPath("home.png") });
  await page.getByRole("link", { name: "Домики" }).click();
  await expect(page).toHaveURL(/login$/);
  await page.getByText("Зарегистрироваться").click();
  await expect(
    page.getByRole("heading", { name: "Регистрация" }),
  ).toBeVisible();
  await page
    .getByLabel("Электронная почта")
    .fill(crypto.randomUUID() + "@example.org");
  await page.getByLabel("Пароль", { exact: true }).fill("test-password");
  await page.getByText("Создать аккаунт").click();
  await expect(page).toHaveURL(/places$/);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Всё о хрюшах" }),
  ).toBeVisible();
  await page.getByText("Смотреть хрюш").click();
  await expect(page).toHaveURL(/pigs$/);
});
