import type { Metadata } from "next";
import "./globals.css";
import { profile, site } from "./data/portfolio";
import { SiteFooter, SiteHeader } from "./ui";

export const metadata: Metadata = {
  metadataBase: site.url ? new URL(site.url) : undefined,
  title: {
    default: `${profile.name} — Full-Stack Developer`,
    template: `%s — ${profile.name}`,
  },
  description: site.description,
  alternates: site.url ? { canonical: "/" } : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: profile.name,
    title: `${profile.name} — Full-Stack Developer`,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title: `${profile.name} — Full-Stack Developer`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <div id="main-content">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
