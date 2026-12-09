import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import {
  contentPattern,
  projectSchema,
  resourceSchema,
  workshopSchema,
} from "./content-schema";

export const collections = {
  workshops: defineCollection({
    loader: glob({
      base: "./src/content/workshops",
      pattern: contentPattern.workshops,
    }),
    schema: workshopSchema,
  }),
  resources: defineCollection({
    loader: glob({
      base: "./workshops",
      pattern: contentPattern.resources,
      generateId: ({ entry }) => entry,
    }),
    schema: resourceSchema,
  }),
  projects: defineCollection({
    loader: glob({
      base: "./workshops",
      pattern: contentPattern.projects,
      generateId: ({ entry }) => entry,
    }),
    schema: projectSchema,
  }),
};
