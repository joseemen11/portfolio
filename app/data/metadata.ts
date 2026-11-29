
import type { Metadata } from "next";
import { localized, site, type Locale } from "./portfolio";
import { launchPreview } from "./projects";

export function pageMetadata(locale: Locale, path: string, name: string, description: string): Metadata {
  const url = new URL(localized(locale, path), site.url);
  const title = path ? `${name} | ${site.name}` : `${site.name} | ${name}`;
  const share = { url: "/share.png", width: 1200, height: 630, alt: site.name };
  return {
    metadataBase: new URL(site.url),
    robots: launchPreview ? { index: false, follow: false } : undefined,
    title,
    description,
    icons: { icon: "/jm.svg" },
    alternates: {
      canonical: url,
      languages: { en: localized("en", path), es: localized("es", path), "x-default": localized("en", path) },
    },
    openGraph: { title, description, url, type: "website", siteName: site.name, locale: locale === "es" ? "es_BO" : "en_US", images: [share] },
    twitter: { card: "summary_large_image", title, description, images: [share] },
  };
}
