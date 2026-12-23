import "dotenv/config";
import { appendFileSync } from "node:fs";
import { resolve } from "node:path";

// Некоторые версии Prisma под Windows требуют существующий файл SQLite.
const url = process.env.DATABASE_URL;
if (!url?.startsWith("file:")) throw Error("Задайте DATABASE_URL для SQLite");
appendFileSync(resolve("prisma", url.slice(5).split("?")[0]), "");
