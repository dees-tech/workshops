import { describe, expect, test } from "vitest";
import { deploymentConfig, sitePath } from "../../src/config/site.mjs";
import {
  projectSchema,
  resourceSchema,
  workshopSchema,
} from "../../src/content-schema";
import { validateContent } from "../../src/content-validation";
import { exampleResource, exampleWorkshop } from "../fixtures/content";

describe("deployment configuration", () => {
  test("generates root and project Pages links", () => {
    expect(sitePath("/", "about/")).toBe("/about/");
    expect(sitePath("/workshops/", "/about/")).toBe("/workshops/about/");
    expect(
      deploymentConfig({ WORKSHOP_SITE: "https://workshops.example.test" }),
    ).toEqual({
      base: "/",
      site: "https://workshops.example.test",
    });
  });
  test("rejects paths in the origin and malformed bases", () => {
    expect(() =>
      deploymentConfig({ WORKSHOP_SITE: "https://example.test/workshops" }),
    ).toThrow();
    expect(() => deploymentConfig({ WORKSHOP_BASE: "/../project" })).toThrow();
  });
});

describe("content validation", () => {
  const workshop = {
    id: exampleWorkshop.id,
    data: workshopSchema.parse(exampleWorkshop),
  };
  const resource = {
    id: `${exampleWorkshop.id}/participant-workbook/example.md`,
    data: resourceSchema.parse(exampleResource),
    body: "Synthetic fixture body.",
  };

  test("validates a workshop with its canonical resource", async () => {
    await expect(
      validateContent([workshop], [resource], []),
    ).resolves.toBeUndefined();
  });

  test("rejects invalid dates, versions, and unsafe download paths", () => {
    expect(
      workshopSchema.safeParse({ ...exampleWorkshop, date: "2026-02-30" })
        .success,
    ).toBe(false);
    expect(
      resourceSchema.safeParse({ ...exampleResource, version: "01.0.0" })
        .success,
    ).toBe(false);
    expect(
      resourceSchema.safeParse({
        ...exampleResource,
        download: {
          source: "../private.pdf",
          basename: "workbook.pdf",
          mediaType: "application/pdf",
          label: "Workbook",
        },
      }).success,
    ).toBe(false);
  });

  test("rejects duplicate resources and published entries without delivery formats", async () => {
    await expect(
      validateContent([workshop], [resource, resource], []),
    ).rejects.toThrow(/Duplicate resource/);
    await expect(
      validateContent([workshop], [{ ...resource, body: "" }], []),
    ).rejects.toThrow(/needs a body/);
  });

  test("project brief references resolve within the project workshop, including drafts", async () => {
    const project = {
      id: `${exampleWorkshop.id}/demo-projects/p01.project.json`,
      data: projectSchema.parse({
        workshopId: exampleWorkshop.id,
        id: "P01",
        name: "Example project",
        description: "Synthetic candidate.",
        status: "published",
        briefResourceId: resource.data.id,
      }),
    };
    const draft = {
      ...resource,
      data: { ...resource.data, status: "draft" as const },
    };
    await expect(
      validateContent([workshop], [draft], [project]),
    ).resolves.toBeUndefined();
    await expect(validateContent([workshop], [], [project])).rejects.toThrow(
      /Project brief/,
    );
  });

  test("defaults to coming soon and rejects invalid poll state", () => {
    expect(workshop.data.voting.state).toBe("coming-soon");
    expect(
      workshopSchema.safeParse({
        ...exampleWorkshop,
        voting: { state: "open" },
      }).success,
    ).toBe(false);
    expect(
      workshopSchema.safeParse({
        ...exampleWorkshop,
        voting: {
          state: "project-selected",
          shortlist: ["P01", "P02", "P03"],
          selected: "P04",
        },
      }).success,
    ).toBe(false);
  });
});
