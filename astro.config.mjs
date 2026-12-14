import { unified } from "@astrojs/markdown-remark";
import resourceTables from "./scripts/resource-tables.mjs";
import { defineConfig } from "astro/config";
import { deploymentConfig } from "./src/config/site.mjs";

export default defineConfig({
  ...deploymentConfig(),
  markdown: { processor: unified({ rehypePlugins: [resourceTables] }) },
  output: "static",
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
});
