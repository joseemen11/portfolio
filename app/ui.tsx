
import Image from "next/image";
import type { ReactNode } from "react";
import { labels, localized, site, type Locale } from "./data/portfolio";
import { launchPreview, type Project } from "./data/projects";
import { LocaleLink, MobileMenu, ThemePicker } from "./theme";

const nav = ["work", "experience", "expertise", "about", "contact"] as const;

export function Frame({ locale, path = "", children }: { locale: Locale; path?: string; children: ReactNode }) {
  const home = localized(locale);
  const other = locale === "en" ? "es" : "en";
  const links = nav.map((key) => <a key={key} href={`${home}#${key}`}>{labels[key][locale]}</a>);

  return (
    <>
      <a className="skip-link" href="#main-content">{labels.skip[locale]}</a>
      <header className="site-header">
        <div className="shell masthead">
          <a className="wordmark" href={home}><Image src="/jm.svg" alt="" width={36} height={36} unoptimized /> <span>{site.name}</span></a>
          <nav className="desktop-nav" aria-label={locale === "es" ? "Principal" : "Main"}>{links}</nav>
          <div className="preferences">
            <LocaleLink href={localized(other, path)} locale={other} />
            <ThemePicker locale={locale} />
          </div>
          <MobileMenu label={locale === "es" ? "Menú" : "Menu"} navigationLabel={locale === "es" ? "Principal" : "Main"}>{links}</MobileMenu>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        {launchPreview && <p className="shell detail">{locale === "es" ? "Vista previa local de lanzamiento" : "Local launch preview"}</p>}
        {children}
      </main>
      <footer className="shell site-footer">
        <a className="wordmark" href={home}>{site.name}</a>
        <span>{site.location[locale]}</span>
        <a href={`mailto:${site.email}`}>{labels.contact[locale]} ↗</a>
      </footer>
    </>
  );
}

export function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  const visual = project.visuals?.[0];
  return (
    <div className={`project-visual ${project.theme}`}>
      {project.logo && <Image className="project-logo" src={project.logo} fill sizes="(max-width: 680px) 65vw, 390px" alt={`${locale === "es" ? "Logotipo de " : "Logo for "}${project.name}`} />}
      {visual && <Image className="project-screen" src={visual.src} alt={visual.alt[locale]} fill sizes="(max-width: 680px) 90vw, 570px" />}
    </div>
  );
}

export function ProjectGrid({ items, locale }: { items: Project[]; locale: Locale }) {
  return (
    <div className="work-grid">
      {items.map((project) => (
        <article className={`work-card ${project.visuals || project.logo ? "has-visual" : ""}`} key={project.slug}>
          {Boolean(project.visuals || project.logo) && <ProjectVisual project={project} locale={locale} />}
          <div className="work-copy">
            <div className="work-meta"><span>{project.category[locale]}</span>{project.status && <span className="status">{project.status[locale]}</span>}</div>
            <h3><a className="case-link" href={localized(locale, `/projects/${project.slug}`)} aria-label={`${labels.view[locale]} · ${project.name}`}>{project.name}<span aria-hidden="true">↗</span></a></h3>
            <p className="work-title">{project.title[locale]}</p>
            <p>{project.summary[locale]}</p>
            <p className="detail">{project.credit[locale]}</p>
            <p className="tech">{(project.highlights || project.stack.slice(0, 4)).join(" · ")}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
