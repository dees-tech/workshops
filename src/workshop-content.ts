import { getCollection, type CollectionEntry } from "astro:content";
import { validateContent } from "./content-validation";
import { canPublish, isListed } from "./publication";

export type Resource = CollectionEntry<"resources">;
export type Project = CollectionEntry<"projects">;
export type Workshop = CollectionEntry<"workshops">;

export async function loadCatalogue() {
  const [workshops, resources, projects] = await Promise.all([
    getCollection("workshops"),
    getCollection("resources"),
    getCollection("projects"),
  ]);
  await validateContent(workshops, resources, projects);
  const listedWorkshops = workshops
    .filter(({ data }) => isListed(data.status))
    .sort(
      (a, b) =>
        b.data.date.localeCompare(a.data.date) || a.id.localeCompare(b.id),
    );

  return listedWorkshops.map((workshop) => ({
    workshop,
    resources: resources
      .filter(
        ({ data }) => data.workshopId === workshop.id && isListed(data.status),
      )
      .sort(
        (a, b) =>
          a.data.order - b.data.order || a.data.id.localeCompare(b.data.id),
      ),
    projects: projects
      .filter(
        ({ data }) => data.workshopId === workshop.id && isListed(data.status),
      )
      .sort((a, b) => a.data.id.localeCompare(b.data.id)),
  }));
}

export async function publishedResources() {
  const catalogue = await loadCatalogue();
  return catalogue.flatMap(({ workshop, resources }) =>
    resources.filter(
      ({ data }) =>
        canPublish(workshop.data.status, data.status) && !data.unavailable,
    ),
  );
}
