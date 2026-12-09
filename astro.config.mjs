import { defineConfig } from "astro/config";
import { deploymentConfig } from "./src/config/site.mjs";

export default defineConfig({
  ...deploymentConfig(),
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
