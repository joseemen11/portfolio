
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { labels, localized, site, type Locale } from "./data/portfolio";
import { projectName, type Project } from "./data/projects";
import { LocalePicker, MobileMenu, ThemePicker } from "./theme";

const nav = ["work", "experience", "about", "contact"] as const;

export function ExternalLink({ href, locale, children }: { href: string; locale: Locale; children: string }) {
  return (
    <a className="external-link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true" focusable="false">
        <path d="M5 11 11 5M6.5 5H11v4.5" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">{locale === "es" ? " (abre en otra pestaña)" : " (opens in a new tab)"}</span>
    </a>
  );
}
export function Frame({ locale, path = "", children }: { locale: Locale; path?: string; children: ReactNode }) {
  const home = localized(locale);
  const es = locale === "es";
  const links = nav.map((key) => <Link key={key} href={`${home}#${key}`}>{labels[key][locale]}</Link>);

  return (
    <>
      <a className="skip-link" href="#main-content">{labels.skip[locale]}</a>
      <header className="site-header">
        <div className="shell masthead">
          <Link className="wordmark" href={home}><span className="identity-mark" aria-hidden="true" /><span className="wordmark-name">{site.name}</span></Link>
          <nav className="desktop-nav" aria-label={es ? "Principal" : "Main"}>{links}</nav>
          <div className="preferences">
            <LocalePicker locale={locale} path={path} />
            <ThemePicker locale={locale} />
          </div>
          <MobileMenu label={es ? "Menú" : "Menu"} navigationLabel={es ? "Principal" : "Main"}>{links}</MobileMenu>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="shell site-footer">
        <Link className="wordmark" href={home}>{site.name}</Link>
        <span>{site.location[locale]}</span>
        <Link href={`${home}#contact`}>{labels.contact[locale]}</Link>
      </footer>
    </>
  );
}

export function ProjectVisual({ project, locale, compact = false }: { project: Project; locale: Locale; compact?: boolean }) {
  const className = compact || !project.visuals ? "work-cover" : "project-visual";
  return (
    <div className={`${className} ${project.theme}`}>
      {project.visuals && <div className="screen-composition">
        {project.visuals.slice(0, compact ? 2 : 3).map(({ src, alt }) => (
          <div className="device-shot" key={src}>
            <Image src={src} alt={alt[locale]} fill sizes="(max-width: 700px) 28vw, 155px" />
          </div>
        ))}
      </div>}
      {project.logo && <Image {...project.logo} className="cover-logo" alt={projectName(project, locale)}
        sizes={project.theme === "yuppi" ? "(max-width: 700px) 39vw, 260px" : undefined}
        unoptimized={project.theme !== "yuppi"} />}
    </div>
  );
}

export function ProjectGrid({ items, locale }: { items: Project[]; locale: Locale }) {
  return (
    <div className="work-grid">
      {items.map((project) => {
        const hasVisual = Boolean(project.visuals || project.logo);
        const titleId = `work-${project.slug}`;
        return (
          <article className={`work-card ${hasVisual ? "has-visual" : project.featured ? "featured-text" : "compact-card"}`} key={project.slug}>
            <Link className="case-link" href={localized(locale, `/projects/${project.slug}`)} aria-labelledby={titleId}>
              {hasVisual && <ProjectVisual project={project} locale={locale} compact />}
              <h3 id={titleId}>{projectName(project, locale)} <span aria-hidden="true">→</span></h3>
            </Link>
            <div className="work-copy">
              <p className="work-title">{project.preview[locale]}</p>
              <div className="work-caption">
                <p className="detail">{project.credit[locale].split(" · ", 1)[0]}</p>
                <p className="work-stack">{(project.highlights || project.stack).slice(0, 3).join(" · ")}</p>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
