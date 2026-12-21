import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import checksums from "../vendor/design-system/checksums.json" with { type: "json" };
const read = (path) => readFileSync(new URL("../" + path, import.meta.url));
for (const [file, expected] of Object.entries(checksums)) {
  assert.equal(
    createHash("sha256").update(read(file)).digest("hex"),
    expected,
    "Check approved design-system asset " + file,
  );
}
console.log("Verified DS-001 Dees theme snapshot and approved brand files.");
