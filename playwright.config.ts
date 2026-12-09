import { defineConfig, devices } from "@playwright/test";
import { deploymentConfig, sitePath } from "./src/config/site.mjs";

const { base } = deploymentConfig();
const url = `http://127.0.0.1:4322${sitePath(base)}`;

export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: url, javaScriptEnabled: false },
  projects: [{ name: "mobile-chromium", use: { ...devices["Pixel 7"] } }],
  webServer: {
    command: "npm run preview -- --ignore-lock --host 127.0.0.1 --port 4322",
    url,
    reuseExistingServer: false,
  },
});
