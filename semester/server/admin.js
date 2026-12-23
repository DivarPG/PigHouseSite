import { db } from "./auth.js";
const email = process.argv[2]?.trim().toLowerCase();
if (!email) throw Error("Укажите почту зарегистрированного пользователя");
await db.user.update({ where: { email }, data: { role: "ADMIN" } });
console.log("Назначена роль ADMIN", email);
await db.$disconnect();
