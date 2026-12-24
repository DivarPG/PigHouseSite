import { test, expect } from "./fixtures.js";
test("Каталог и форма помещаются на узком экране", async ({
  catalog: page,
}, info) => {
  await page.setViewportSize({ width: 360, height: 740 });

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
});
test("Отрицательный возраст и пустое описание не проходят проверку", async ({
  catalog: page,
}) => {
  await page.getByLabel("Редактировать").click();
  const age = page.getByLabel("Возраст, мес.");
  await age.fill("-1");
  await page.getByText("Сохранить").click();
  expect(await age.evaluate((el) => el.validity.rangeUnderflow)).toBe(true);
  await age.fill("12");
  await page.getByLabel("Описание").fill("   ");
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("alert")).toContainText("Добавьте описание");
});
test("После сбоя сети данные формы можно сохранить повторно", async ({
  catalog: page,
}) => {
  await page.getByLabel("Редактировать").click();
  const age = page.getByLabel("Возраст, мес.");
  await age.fill("12");
  await page.getByLabel("Описание").fill("Новое описание");
  await page.route("**/api/pigs/*", (route) => route.abort(), { times: 1 });
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("alert")).toContainText("Нет связи");
  await expect(age).toHaveValue("12");
  await page.getByText("Сохранить").click();
  await expect(page.getByRole("article")).toContainText("Новое описание");
});
