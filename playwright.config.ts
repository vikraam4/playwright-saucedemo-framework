import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  workers: 1,
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  timeout: 30000,
  retries: 1,

  use: {
    headless: true,
    baseURL: "https://www.saucedemo.com",
    screenshot: "only-on-failure",
    video: "on"
  },

  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"]
      }
    }
  ],

  reporter: [
    ["list"],
    ["html", {
      outputFolder: "playwright-report",
      open: "never"
    }]
  ]
});