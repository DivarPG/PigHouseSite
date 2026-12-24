import { db } from "./db.js";
const email = process.argv[2]?.trim().toLowerCase();
try {
  if (!email) throw Error("Укажите почту зарегистрированного пользователя");
  const { count } = await db.user.updateMany({
    where: { email },
    data: { role: "ADMIN" },
  });
  if (!count) throw Error("Пользователь не найден");
  console.log("Назначена роль ADMIN", email);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await db.$disconnect();
}
