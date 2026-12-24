import { test, expect, pig } from "./fixtures.js";
import { fillPig } from "./forms.js";

test("Создание карточки в пустом каталоге", async ({ userPage: page }) => {
  await page.goto("/pigs");
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
  await page.getByRole("button", { name: "Добавить хрюшу" }).click();
  await fillPig(page, pig);
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByRole("article")).toContainText(pig.name);
  await page.reload();
  await expect(page.getByRole("article")).toContainText(pig.description);
});

test("Отмена сохраняет исходную кличку", async ({ catalog: page }) => {
  await page.getByLabel("Редактировать").click();
  const name = page.getByLabel("Кличка");
  await expect(name).toHaveValue(pig.name);
  await name.fill("Бублик");
  await page.getByRole("button", { name: "Отменить" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("article")).toContainText(pig.name);
});

test("Новая кличка сохраняется после перезагрузки", async ({
  catalog: page,
}) => {
  await page.getByLabel("Редактировать").click();
  await page.getByLabel("Кличка").fill("Бублик");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByRole("article")).toContainText("Бублик");
  await page.reload();
  await expect(page.getByRole("article")).toContainText("Бублик");
});

test("Отмена удаления оставляет карточку", async ({ catalog: page }) => {
  await page.getByLabel("Удалить").click();
  await page.getByRole("button", { name: "Отменить" }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("article")).toContainText(pig.name);
});

test("Подтверждённое удаление сохраняется в базе", async ({
  catalog: page,
}) => {
  await page.getByLabel("Удалить").click();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Удалить" })
    .click();
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
});
