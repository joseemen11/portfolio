import type { MetadataRoute } from "next";
import { projects, site } from "./data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];

  return [
    { url: site.url },
    { url: `${site.url}/projects` },
    ...projects.map((project) => ({ url: `${site.url}/projects/${project.slug}` })),
  ];
}
