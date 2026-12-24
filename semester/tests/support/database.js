import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { copyFileSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

// Каждый файл принадлежит только создавшему его тесту или процессу.
export function createDatabase(template) {
  const name = "test-" + randomUUID() + ".db";
  const path = join("prisma", name);
  const url = "file:./" + name;
  const dispose = () => rmSync(path, { force: true });
  if (template) copyFileSync(template.path, path);
  else {
    writeFileSync(path, "", { flag: "wx" });
    try {
      execFileSync(
        process.execPath,
        ["node_modules/prisma/build/index.js", "migrate", "deploy"],
        { env: { ...process.env, DATABASE_URL: url } },
      );
    } catch (error) {
      dispose();
      throw error;
    }
  }
  return { url, path, dispose };
}
