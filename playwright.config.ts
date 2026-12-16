import { defineConfig } from "@playwright/test";

const baseURL = process.env.PLAYWRIGHT_BASE_URL || "http://localhost:3147";

export default defineConfig({
  testDir: "tests",
  workers: 2,
  use: { baseURL, reducedMotion: "reduce", trace: "retain-on-failure" },
  webServer: process.env.PLAYWRIGHT_BASE_URL ? undefined : {
    command: "npm run dev -- --port 3147",
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
