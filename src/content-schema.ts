import { z } from "zod";

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const label = z.string().trim().min(1);
const status = z.enum(["draft", "coming-soon", "published", "archived"]);
const projectId = z.string().regex(/^P[0-9]{2,}$/);
const https = z.url({ protocol: /^https$/ }).refine((value) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return !url.username && !url.password;
}, "Use an HTTPS URL without credentials.");
const link = z.strictObject({ url: https, label });
const shortlist = z
  .array(projectId)
  .length(3)
  .refine(
    (ids) => new Set(ids).size === ids.length,
    "The shortlist must contain three distinct projects.",
  );
const voting = z
  .discriminatedUnion("state", [
    z.strictObject({ state: z.literal("coming-soon") }),
    z.strictObject({ state: z.literal("closed") }),
    z.strictObject({
      state: z.literal("open"),
      provider: label,
      url: https,
      methodology: https,
      qrImage: z
        .string()
        .regex(/^events\/[a-z0-9-]+\.png$/)
        .optional(),
      privacy: label,
    }),
    z.strictObject({
      state: z.literal("results-available"),
      shortlist,
      results: link.optional(),
    }),
    z.strictObject({
      state: z.literal("project-selected"),
      shortlist,
      selected: projectId,
      results: link.optional(),
    }),
  ])
  .refine(
    (vote) =>
      vote.state !== "project-selected" ||
      vote.shortlist.includes(vote.selected),
    "The selected project must be shortlisted.",
  );

const reservedWorkshopIds = new Set([
  "about",
  "catalogue",
  "downloads",
  "workshops",
]);

export const workshopSchema = z.strictObject({
  id: slug.refine(
    (id) => !reservedWorkshopIds.has(id),
    "This workshop ID is reserved for a site route.",
  ),
  title: label,
  event: label,
  date: z.iso.date(),
  facilitator: z.strictObject({ name: label, designation: label }),
  status,
  updated: z.iso.date(),
  agenda: z
    .array(
      z.strictObject({
        order: z.int(),
        label,
        time: z
          .strictObject({
            local: z.iso.time({ precision: -1 }),
            timeZone: label,
          })
          .optional(),
      }),
    )
    .optional(),
  voting: voting.default({ state: "coming-soon" }),
});

const basename = z
  .string()
  .regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*(?:\.[a-zA-Z0-9][a-zA-Z0-9_-]*)+$/);
const download = z.strictObject({
  source: z.string().regex(/^(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9][a-zA-Z0-9_.-]*$/),
  basename,
  mediaType: z.enum(["application/pdf", "text/plain", "text/markdown"]),
  label,
});

export const resourceSchema = z
  .strictObject({
    workshopId: slug,
    id: slug,
    title: label,
    type: z.enum([
      "agenda",
      "slides",
      "workbook",
      "framework",
      "explainer",
      "prompt",
      "template",
      "checklist",
      "playbook",
      "demo",
      "further-learning",
    ]),
    summary: label,
    status,
    order: z.int(),
    updated: z.iso.date(),
    version: z
      .string()
      .regex(
        /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?(?:\+[\da-zA-Z-]+(?:\.[\da-zA-Z-]+)*)?$/,
      )
      .refine(
        (version) =>
          !version
            .split("+")[0]
            ?.split(/-(.*)/s)[1]
            ?.split(".")
            .some((part) => /^0\d+$/.test(part)),
        "Numeric prerelease identifiers cannot have leading zeroes.",
      ),
    author: label,
    unavailable: z.literal(true).optional(),
    download: download.optional(),
    external: link.optional(),
  })
  .refine(
    (resource) =>
      !resource.unavailable ||
      (resource.status === "published" &&
        !resource.download &&
        !resource.external),
    "An unavailable notice must be published and have no destination.",
  );

export const projectSchema = z.strictObject({
  workshopId: slug,
  id: projectId,
  name: label,
  description: label,
  status,
  briefResourceId: slug.optional(),
  details: z
    .strictObject({
      problem: label,
      users: z.array(label).min(1),
      journey: label,
      aiCapability: label.optional(),
    })
    .optional(),
});

export const contentPattern = {
  workshops: "*.yaml",
  resources:
    "*/{presentation,participant-workbook,frameworks,prompts,templates,checklists,hackathon-playbook,demo-projects,further-learning}/**/*.{md,yaml}",
  projects: "*/demo-projects/**/*.project.json",
};
