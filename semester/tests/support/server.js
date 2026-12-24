import { fork } from "node:child_process";
import { once } from "node:events";
export async function withServer(database, run) {
  const child = fork("server/index.js", [], {
    env: { ...process.env, DATABASE_URL: database.url, PORT: "0" },
  });
  try {
    const [port] = await once(child, "message", {
      signal: AbortSignal.timeout(15000),
    });
    return await run("http://127.0.0.1:" + port);
  } finally {
    if (child.exitCode === null && !child.signalCode) {
      const exited = once(child, "exit");
      child.kill();
      await exited;
    }
  }
}
