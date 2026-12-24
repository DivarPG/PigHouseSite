import { test, expect, create, pig } from "./fixtures.js";
async function openPair(page) {
  await create(page.request, "pigs", {
    ...pig,
    name: "Ася",
    color: "Розовый",
    ageMonths: 12,
  });
  await create(page.request, "pigs", pig);
  await page.goto("/pigs");
  const cards = page.getByRole("article");
  await expect(cards).toHaveCount(2);
  return cards;
}

test("Сортировка по кличке, возрасту и времени добавления", async ({
  userPage: page,
}) => {
  const cards = await openPair(page);
  const sort = page.getByLabel("Сортировка");
  await expect(cards.first()).toContainText("Яша");
  await sort.selectOption("name");
  await expect(cards.first()).toContainText("Ася");
  await sort.selectOption("age");
  await expect(cards.first()).toContainText("Яша");
});
for (const [query, name] of [
  ["яША", "Яша"],
  ["рОЗОВЫЙ", "Ася"],
]) {
  test(
    "Поиск без учёта регистра по запросу " + query,
    async ({ userPage: page }) => {
      const cards = await openPair(page);
      await page.getByLabel("Поиск").fill(query);
      await expect(cards).toHaveCount(1);
      await expect(cards).toContainText(name);
    },
  );
}
test("Поиск отсчитывает 500 мс с последнего ввода", async ({
  userPage: page,
}) => {
  await page.clock.install({ time: new Date("2026-01-10T10:00:00Z") });
  await openPair(page);
  await page.clock.pauseAt(new Date("2026-01-10T10:01:00Z"));
  const search = page.getByLabel("Поиск");
  await search.fill("нет");
  await page.clock.runFor(300);
  await search.fill("другое");
  await page.clock.runFor(499);
  await expect(page.getByRole("article")).toHaveCount(2);
  await page.clock.runFor(1);
  await expect(page.getByText("Ничего не найдено")).toBeVisible();
});
