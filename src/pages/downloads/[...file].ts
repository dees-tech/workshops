import type { APIRoute } from "astro";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { downloadParts } from "../../config/routes";
import { publishedResources } from "../../workshop-content";

export async function getStaticPaths() {
  return (await publishedResources()).flatMap(({ data }) => {
    if (!data.download) return [];
    return [
      {
        params: { file: downloadParts(data, data.download.basename).join("/") },
        props: { workshopId: data.workshopId, download: data.download },
      },
    ];
  });
}

export const GET: APIRoute = async ({ props }) => {
  const { workshopId, download } = props as {
    workshopId: string;
    download: { source: string; mediaType: string };
  };
  const bytes = await readFile(join("workshops", workshopId, download.source));
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": download.mediaType },
  });
};
