import {
  readFileSync,
  writeFileSync,
  existsSync,
  globSync,
  mkdirSync,
  realpathSync,
} from "node:fs";
import { parse } from "yaml";
import { join } from "node:path";
import { resourceSchema, workshopSchema } from "../src/content-schema.ts";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { resolve } from "node:path";
const version = "1.0.1";
const stage = "release/vibe-coding-2026-" + version;
const digest = (bytes) => createHash("sha256").update(bytes).digest("hex");
const root = "workshops/vibe-coding-2026";
const workshop = workshopSchema.parse(
  parse(readFileSync("src/content/workshops/vibe-coding-2026.yaml", "utf8")),
);
assert.equal(workshop.id, "vibe-coding-2026");
assert.equal(workshop.voting.state, "closed");
if (workshop.status !== "published") throw Error("Workshop unavailable");
const agenda = readFileSync(
  join(root, "presentation/workshop-curriculum.md"),
  "utf8",
);
const minutes = [...agenda.matchAll(/^\|[^|]+\|\s*(\d+)\s*\|/gm)].map((match) =>
  Number(match[1]),
);
const durationMinutes = minutes.pop();
if (
  durationMinutes !== 120 ||
  minutes.reduce((a, b) => a + b, 0) !== durationMinutes
)
  throw Error("Check agenda total");
const published = new Map();
let steps = [];
for (const file of globSync("*/*.{md,yaml}", { cwd: root })) {
  const path = resolve(root, file);
  assert.equal(realpathSync(path), realpathSync(root) + "/" + file);
  const source = readFileSync(path, "utf8");
  const item = parse(
    file.endsWith(".md") ? source.split(/^---\r?$/m)[1] : source,
  );
  if (item.status !== "published" || item.workshopId !== "vibe-coding-2026")
    continue;
  resourceSchema.parse(item);
  if (item.unavailable) continue;
  const { id, title, version, updated, summary, type } = item;
  if (published.has(id) || !/^[a-z0-9-]+$/.test(id)) throw Error(file);
  published.set(id, {
    id,
    title,
    version,
    updated,
    summary,
    type,
    href:
      "https://dees-tech.github.io/workshops/vibe-coding-2026/resources/" +
      id +
      "/",
  });
  if (id === "build-framework")
    steps = source
      .split("\n")
      .filter((line) => /^\| [BUILD] —/.test(line))
      .map((line) => {
        const [phase, question, output, review] = line
          .split("|")
          .slice(1, -1)
          .map((v) => v.trim());
        return {
          letter: phase[0],
          name: phase.slice(4),
          question,
          output,
          review,
        };
      });
}
if (steps.map((x) => x.letter).join("") !== "BUILD")
  throw Error("Review changed BUILD table");
function get(id) {
  if (!published.has(id)) throw Error("Missing published item " + id);
  return published.get(id);
}
const build = get("build-framework"),
  slides = get("presentation");
build.href = "/resources/frameworks/build";
build.title = "The BUILD framework";
if (slides.version !== "1.3.1") throw Error("Review new slides");
slides.href =
  "/resources/downloads/vibe-coding-2026/presentation/1.3.1/participants.pdf";
const pdf = readFileSync(
  "dist/downloads/vibe-coding-2026/presentation/1.3.1/vibe-coding-workshop-participants-v1.3.1.pdf",
);
const pdfSha256 = digest(pdf);
assert.equal(
  pdfSha256,
  "40850eaa0b23decef0521120ec6f4d2f53d5c51b5b854c44423826549795348a",
  "Review changed PDF before publishing",
);
const groups = [
  [
    "Participant materials",
    "presentation participant-workbook workshop-curriculum workshop-overview",
  ],
  [
    "Foundations",
    "build-framework software-development-foundations working-software ai-tool-selection technical-architecture software-maturity",
  ],
  [
    "Prompts and planning",
    "prompt-library comprehensive-prompt-library how-to-prompt effective-prompting product-definition-canvas agent-instructions",
  ],
  [
    "Starter kits and setup",
    "starter-repositories standalone-web-app-starter full-stack-web-app-starter project-setup git-and-github-with-ai countdown-timer",
  ],
  [
    "Project briefs",
    "a04-p01 a04-p02 a04-p03 a04-p04 a04-p05 a04-p06 a04-p07 a04-p08",
  ],
  [
    "Testing and delivery",
    "working-software-checklist deployment-guide hackathon-execution-playbook pitch-template learning-resources",
  ],
].map(([title, ids]) => ({ title, items: ids.split(" ").map(get) }));
const ids = groups.flatMap((group) => group.items.map((item) => item.id));
assert.equal(ids.length, 35);
assert.equal(new Set(ids).size, 35);
assert(!ids.includes("audience-voting"));
for (const id of ids)
  readFileSync("dist/vibe-coding-2026/resources/" + id + "/index.html");
const payload = {
  schema: 1,
  version,
  scope: "public",
  date: workshop.date,
  durationMinutes,
  votingClosed: true,
  steps,
  groups,
  pdfSha256,
  pdfBytes: pdf.length,
};
const content = JSON.stringify(payload, null, 2) + "\n";
// D05 covers this exact package, including the digest of the participant PDF.
assert.equal(
  digest(content),
  "0090b5f7f3f573e48584df0c263ecf3ec492a10491e2fe5825d41074512c6d9f",
  "Review changed material before updating the approved public package.",
);
mkdirSync(stage, { recursive: true });
for (const [file, bytes] of [
  ["resources.json", Buffer.from(content)],
  ["participants.pdf", pdf],
]) {
  const path = join(stage, file);
  if (existsSync(path)) {
    assert.equal(
      digest(readFileSync(path)),
      digest(bytes),
      "Version already exists with different content. Bump the release version.",
    );
  } else writeFileSync(path, bytes, { flag: "wx" });
}
console.log(stage, digest(content));
