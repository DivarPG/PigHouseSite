import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:4189";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.js",
  workers: 1,
  timeout: 60000,
  use: {
    baseURL,
    headless: false,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: ["chromium", "firefox", "webkit"].map((browserName) => ({
    name: browserName,
    use: { browserName },
  })),
  webServer: {
    command: "npm start",
    url: baseURL,
    env: { PORT: "4189", DATABASE_URL: "file:./e2e.db" },
    reuseExistingServer: false,
  },
});
