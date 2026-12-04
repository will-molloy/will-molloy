import { defineConfig, devices } from "@playwright/test";
import { production } from "./production.mjs";

export default defineConfig({
  testDir: ".",
  outputDir: "test-results",
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [["github"], ["html", { outputFolder: "playwright-report", open: "never" }], ["json", { outputFile: "results.json" }]]
    : "list",
  use: {
    baseURL: production,
  },
  projects: [
    { name: "http", testMatch: "http.spec.mjs" },
    { name: "chromium", testMatch: "page.spec.mjs", use: devices["Desktop Chrome"] },
    { name: "firefox", testMatch: "page.spec.mjs", use: devices["Desktop Firefox"] },
  ],
});
