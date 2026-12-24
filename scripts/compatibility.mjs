import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { join } from "node:path";
const prefix = "https://dees-tech.github.io/workshops/";
const event = "vibe-coding-2026/";
const published = "release/vibe-coding-2026-1.0.1";
const data = JSON.parse(readFileSync(published + "/resources.json"));
const ids = data.groups.flatMap((g) => g.items.map((i) => i.id));
const original = [
  "",
  "about/",
  "catalogue/",
  event,
  ...[...ids, "audience-voting"].map((id) => event + "resources/" + id + "/"),
];
const rows = [];
for (const path of original) {
  const html = readFileSync(join("dist", path, "index.html"), "utf8");
  assert(html.includes('rel="canonical" href="' + prefix + path + '"'), path);
  rows.push([prefix + path, prefix + path, "keep"]);
  if (!path || path === "about/") continue;
  const alias = "workshops/" + (path === "catalogue/" ? "" : path);
  const redirect = readFileSync(join("dist", alias, "index.html"), "utf8");
  assert(
    redirect.includes('rel="canonical" href="' + prefix + path + '"'),
    alias,
  );
  assert(redirect.includes('content="0;url=/workshops/' + path + '"'), alias);
  assert(redirect.includes('href="/workshops/' + path + '"'), alias);
  assert(redirect.includes("target + location.search + location.hash"), alias);
  rows.push([
    prefix + alias,
    prefix + path,
    path === event ? "QR alias" : "alias",
  ]);
}
const binary =
  "downloads/vibe-coding-2026/presentation/1.3.1/vibe-coding-workshop-participants-v1.3.1.pdf";
assert.equal(
  createHash("sha256")
    .update(readFileSync("dist/" + binary))
    .digest("hex"),
  data.pdfSha256,
);
rows.push([prefix + binary, prefix + binary, "keep PDF"]);
assert.equal(new Set(rows.map((r) => r[0])).size, 79);
const output =
  [
    "source,retained_destination,handling",
    ...rows.map((row) => row.join(",")),
  ].join("\n") + "\n";
writeFileSync("release/compatibility.csv", output);
assert.equal(
  readdirSync("dist", { recursive: true }).filter((path) =>
    path.endsWith("index.html"),
  ).length,
  78,
);
console.log("40 canonical pages, 38 aliases and the versioned PDF verified.");
