import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parse } from "parse5";
import { deploymentConfig, sitePath } from "../src/config/site.mjs";

const { base, site = "https://workshops.example.test" } = deploymentConfig();
const output = "dist";
const prefix = sitePath(base);
const documents = new Map();
let count = 0;
let failures = 0;

function documentInfo(file) {
  if (documents.has(file)) return documents.get(file);
  const ids = new Set();
  const links = [];
  const nodes = [parse(readFileSync(file, "utf8"))];

  for (const node of nodes) {
    nodes.push(...(node.childNodes ?? []));
    for (const { name, value } of node.attrs ?? []) {
      if (name === "id" || (node.tagName === "a" && name === "name"))
        ids.add(value);
      if (name === "href" || name === "src") links.push(value);
    }
  }

  const info = { ids, links };
  documents.set(file, info);
  return info;
}

for (const name of readdirSync(output, { recursive: true })) {
  const file = join(output, name);
  if (!file.endsWith(".html")) continue;
  const page = sitePath(
    base,
    relative(output, file).replace(/(^|\/)index\.html$/, "$1"),
  );
  for (const href of documentInfo(file).links) {
    const url = new URL(href, new URL(page, site));
    if (url.origin !== site) continue;
    count++;

    const path = decodeURIComponent(url.pathname);
    const target = join(
      output,
      path.slice(prefix.length),
      path.endsWith("/") ? "index.html" : "",
    );
    const fragment = decodeURIComponent(url.hash.slice(1));
    const validFragment =
      !fragment ||
      (target.endsWith(".html") &&
        existsSync(target) &&
        documentInfo(target).ids.has(fragment));
    if (!path.startsWith(prefix) || !existsSync(target) || !validFragment) {
      console.error(`${file}: unresolved internal reference ${href}`);
      failures++;
    }
  }
}

console.log(`Checked ${count} internal references under ${prefix}.`);
if (failures) process.exitCode = 1;
