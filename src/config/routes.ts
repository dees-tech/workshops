import { sitePath } from "./site.mjs";

export function cataloguePath() {
  return sitePath(import.meta.env.BASE_URL, "catalogue/");
}

export function workshopPath(id: string) {
  return sitePath(import.meta.env.BASE_URL, `${id}/`);
}

export function resourcePath(workshopId: string, resourceId: string) {
  return `${workshopPath(workshopId)}resources/${resourceId}/`;
}

export function downloadParts(
  resource: { workshopId: string; id: string; version: string },
  basename: string,
) {
  return [resource.workshopId, resource.id, resource.version, basename];
}

export function downloadPath(
  resource: Parameters<typeof downloadParts>[0],
  basename: string,
) {
  const path = downloadParts(resource, basename).join("/");
  return sitePath(import.meta.env.BASE_URL, `downloads/${path}`);
}
