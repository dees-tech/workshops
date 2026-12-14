import { describe, expect, test } from "vitest";
import { downloadPath } from "../../src/config/routes";
import { resourceSchema, workshopSchema } from "../../src/content-schema";
import {
  canPublish,
  formatDate,
  isListed,
  resourceAvailability,
} from "../../src/publication";
import { exampleResource, exampleWorkshop } from "../fixtures/content";

test("publication requires a published parent and draft or archived items never list", () => {
  expect(isListed("draft")).toBe(false);
  expect(isListed("archived")).toBe(false);
  expect(isListed("coming-soon")).toBe(true);
  expect(canPublish("coming-soon", "published")).toBe(false);
  expect(resourceAvailability("published", { status: "coming-soon" })).toBe(
    "Coming soon",
  );
  expect(
    resourceAvailability("published", {
      status: "published",
      unavailable: true,
    }),
  ).toBe("Unavailable");
});

test("unavailable notices reject destinations", () => {
  const notice = { ...exampleResource, unavailable: true };
  expect(resourceSchema.safeParse(notice).success).toBe(true);
  expect(
    resourceSchema.safeParse({
      ...notice,
      external: { url: "https://example.test/file", label: "Download" },
    }).success,
  ).toBe(false);
});

describe("configured voting states", () => {
  const shortlist = ["P01", "P02", "P03"];
  const poll = {
    state: "open",
    provider: "Example polling",
    url: "https://poll.example.test/vote",
    methodology: "https://poll.example.test/methodology",
    privacy: "Example privacy notice.",
  };

  test.each([
    { state: "coming-soon" },
    poll,
    { state: "closed" },
    { state: "results-available", shortlist },
    { state: "project-selected", shortlist, selected: "P03" },
  ])("accepts valid $state configuration", (voting) => {
    expect(
      workshopSchema.safeParse({ ...exampleWorkshop, voting }).success,
    ).toBe(true);
  });

  test("rejects malformed URLs and duplicate shortlist entries", () => {
    expect(
      workshopSchema.safeParse({
        ...exampleWorkshop,
        voting: { ...poll, url: "invalid" },
      }).success,
    ).toBe(false);
    expect(
      workshopSchema.safeParse({
        ...exampleWorkshop,
        voting: {
          state: "results-available",
          shortlist: ["P01", "P02", "P02"],
        },
      }).success,
    ).toBe(false);
  });
});

test("download URLs preserve literal SemVer build metadata in the static path", () => {
  const resource = { ...exampleResource, version: "1.0.0+fixture" };
  expect(downloadPath(resource, "workbook.txt")).toBe(
    "/downloads/example-workshop/example-resource/1.0.0+fixture/workbook.txt",
  );
});

test("calendar dates use the requested locale with a stable English fallback", () => {
  expect(formatDate("2026-12-11")).toBe("11 December 2026");
  expect(formatDate("2026-12-11", "fr-FR")).toBe("11 décembre 2026");
  expect(formatDate("2026-12-11", "invalid_locale")).toBe("11 December 2026");
});
