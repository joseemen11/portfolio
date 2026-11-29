
import type { MetadataRoute } from "next";
import { locales, localized, site } from "./data/portfolio";
import { projects } from "./data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap((path) => locales.map((locale) => ({
    url: site.url + localized(locale, path),
    alternates: { languages: { en: site.url + localized("en", path), es: site.url + localized("es", path) } },
  })));
}
