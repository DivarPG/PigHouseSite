export async function fillPig(page, pig) {
  const form = page.getByRole("dialog");
  await form.getByLabel("Кличка").fill(pig.name);
  await form.getByLabel("Окрас").fill(pig.color);
  await form.getByLabel("Возраст, мес.").fill(String(pig.ageMonths));
  await form.getByLabel("Вес, кг").fill(String(pig.weightKg));
  await form.getByLabel("Описание").fill(pig.description);
  if (pig.distinctiveMark)
    await form.getByLabel("Особая примета").fill(pig.distinctiveMark);
}
