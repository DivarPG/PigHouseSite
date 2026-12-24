import { test, expect, create, pig } from "./fixtures.js";
import { fillPig } from "./forms.js";
const house = { name: "Лужайка", description: "У озера" };
test("Создание домика", async ({ userPage: page }) => {
  await page.goto("/places");
  await page.getByRole("link", { name: "Добавить домик" }).click();
  await page.getByLabel("Название").fill(house.name);
  await page.getByLabel("Описание").fill(house.description);
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByRole("article")).toContainText(house.name);
});
test("Переименование домика", async ({ userPage: page }) => {
  await create(page.request, "places", house);
  await page.goto("/places");
  await page.getByRole("link", { name: "Редактировать" }).click();
  await expect(page.getByLabel("Название")).toHaveValue(house.name);
  await page.getByLabel("Название").fill("Полянка");
  await page.getByRole("button", { name: "Сохранить" }).click();
  await expect(page.getByRole("article")).toContainText("Полянка");
});
test("Особая примета обитателя видна на подробной странице", async ({
  userPage: page,
}) => {
  const place = await create(page.request, "places", house);
  await page.goto("/places");
  await page.getByRole("link", { name: house.name }).click();
  await page.getByRole("button", { name: "Добавить хрюшу" }).click();
  await expect(
    page.getByRole("dialog").getByRole("combobox", { name: "Домик" }),
  ).toHaveValue(place.id);
  await fillPig(page, { ...pig, distinctiveMark: "Пятно на ушке" });
  await page.getByRole("button", { name: "Сохранить" }).click();
  await page.getByRole("link", { name: pig.name }).click();
  await expect(page.getByText(/Особая примета — Пятно/)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/Особая примета — Пятно/)).toBeVisible();
});
test("Удаление домика требует подтверждения и удаляет обитателей", async ({
  userPage: page,
}) => {
  const place = await create(page.request, "places", house);
  await create(page.request, "pigs", { ...pig, placeId: place.id });
  await page.goto("/places");
  const remove = page
    .getByRole("article")
    .getByRole("button", { name: "Удалить" });
  await remove.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Количество хрюш — 1");
  await dialog.getByRole("button", { name: "Отменить" }).click();
  await expect(dialog).toHaveCount(0);
  await remove.click();
  await dialog.getByRole("button", { name: "Удалить" }).click();
  await expect(page.getByText("Пока нет домиков")).toBeVisible();
  await page.getByRole("link", { name: "Хрюши", exact: true }).click();
  await expect(page.getByText("Здесь пока нет хрюш")).toBeVisible();
});
