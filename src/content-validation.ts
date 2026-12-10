import { lstat, realpath } from "node:fs/promises";
import { join, resolve } from "node:path";
import { canPublish } from "./publication";
import type { z } from "zod";
import type {
  projectSchema,
  resourceSchema,
  workshopSchema,
} from "./content-schema";

type Workshop = z.infer<typeof workshopSchema>;
type Resource = z.infer<typeof resourceSchema>;
type Project = z.infer<typeof projectSchema>;
type Entry<T> = { id: string; data: T; body?: string };

const extensions = {
  "application/pdf": ".pdf",
  "text/plain": ".txt",
  "text/markdown": ".md",
};

async function validateDownload(
  root: string,
  resource: Resource & { download: NonNullable<Resource["download"]> },
) {
  const { source, basename, mediaType } = resource.download;
  const expected = extensions[mediaType];

  if (!source.endsWith(expected) || !basename.endsWith(expected)) {
    throw new Error(
      `Download extension does not match its media type: ${resource.id}`,
    );
  }

  const path = join(root, resource.workshopId, source);
  const file = await lstat(path);
  if (!file.isFile() || (await realpath(path)) !== path) {
    throw new Error(
      `Download must be a regular file within its canonical workshop path: ${source}`,
    );
  }
}

export async function validateContent(
  workshops: Entry<Workshop>[],
  resources: Entry<Resource>[],
  projects: Entry<Project>[],
  root = resolve("workshops"),
) {
  const knownWorkshops = new Map<string, Workshop>();
  for (const { id, data } of workshops) {
    if (id !== data.id || knownWorkshops.has(data.id)) {
      throw new Error(
        `Workshop ID must be unique and match its filename: ${data.id}`,
      );
    }
    knownWorkshops.set(id, data);
  }

  const knownResources = new Set<string>();
  for (const { id, data, body } of resources) {
    const key = `${data.workshopId}/${data.id}`;
    const workshop = knownWorkshops.get(data.workshopId);
    if (
      knownResources.has(key) ||
      !workshop ||
      !id.startsWith(`${data.workshopId}/`)
    ) {
      throw new Error(`Duplicate resource or invalid workshop path: ${key}`);
    }
    knownResources.add(key);
    if (data.unavailable && body?.trim()) {
      throw new Error(
        `Unavailable notice must contain listing copy only: ${key}`,
      );
    }
    if (!canPublish(workshop.status, data.status) || data.unavailable) continue;

    if (!body?.trim() && !data.external && !data.download) {
      throw new Error(
        `Published resource needs a body, external link or download: ${key}`,
      );
    }
    if (data.download)
      await validateDownload(root, { ...data, download: data.download });
  }

  const knownProjects = new Map<string, Project>();
  for (const { id, data } of projects) {
    const key = `${data.workshopId}/${data.id}`;
    if (
      data.briefResourceId &&
      !knownResources.has(`${data.workshopId}/${data.briefResourceId}`)
    ) {
      throw new Error(
        `Project brief must reference a resource in its workshop: ${key}`,
      );
    }
    if (
      knownProjects.has(key) ||
      !knownWorkshops.has(data.workshopId) ||
      !id.startsWith(`${data.workshopId}/`)
    ) {
      throw new Error(`Duplicate project or invalid workshop path: ${key}`);
    }
    knownProjects.set(key, data);
  }

  for (const { data } of workshops) {
    if (data.status !== "published") continue;
    const vote = data.voting;
    if (!("shortlist" in vote)) continue;
    for (const id of vote.shortlist) {
      if (knownProjects.get(`${data.id}/${id}`)?.status !== "published") {
        throw new Error(
          `Shortlist includes an ineligible project: ${data.id}/${id}`,
        );
      }
    }
  }
}
