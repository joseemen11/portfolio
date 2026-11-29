
import Image from "next/image";
import { notFound } from "next/navigation";
import { isLocale, labels, localized } from "../../../data/portfolio";
import { pageMetadata } from "../../../data/metadata";
import { getProject, projects } from "../../../data/projects";
import { Frame, ProjectVisual } from "../../../ui";

type Props = { params: Promise<{ locale: string; slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getCase(params: Props["params"]) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  return { locale, project, path: `/projects/${slug}` };
}

export async function generateMetadata({ params }: Props) {
  const { locale, project, path } = await getCase(params);
  return pageMetadata(locale, path, `${project.name} — ${project.title[locale]}`, project.summary[locale]);
}

export default async function Case({ params }: Props) {
  const { locale, project, path } = await getCase(params);
  const es = locale === "es";
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const hasVisual = Boolean(project.logo || project.visuals?.length);

  return (
    <Frame locale={locale} path={path}>
      <article className="shell case-page">
        <a className="text-link breadcrumb" href={localized(locale, "/projects")}>← {labels.all[locale]}</a>
        <header className={`case-hero ${hasVisual ? "case-with-visual" : ""}`}>
          <div className="page-heading">
            <div className="work-meta"><span>{project.category[locale]}</span>{project.status && <span className="status">{project.status[locale]}</span>}</div>
            <h1>{project.name}</h1>
            <p className="case-subtitle">{project.title[locale]}</p>
            <p>{project.summary[locale]}</p>
            <p className="detail">{project.credit[locale]}</p>
            {project.links?.[0] && <a className="text-link" href="#evidence">{labels.evidence[locale]} ↓</a>}
          </div>
          {hasVisual && <ProjectVisual project={project} locale={locale} />}
        </header>
        <section className="section split"><h2>{labels.contribution[locale]}</h2><div><p>{project.contribution[locale]}</p><p className="tech">{project.stack.join(" · ")}</p></div></section>
        <section className="section split"><h2>{labels.decisions[locale]}</h2>
          <div className="stories">{project.decisions.map(({ title, detail }) => <div key={title.en}><h3>{title[locale]}</h3><p>{detail[locale]}</p></div>)}</div>
        </section>
        <section className="section" aria-labelledby="architecture">
          <div className="section-heading"><h2 id="architecture">{labels.architecture[locale]}</h2></div>
          <p className="section-deck">{es ? "Diagramas conceptuales. Abre cada etapa para ver su función." : "Conceptual diagrams. Expand each stage to see what it does."}</p>
          {project.flows.map(({ title, stages }) => (
            <section className="flow" key={title.en}>
              <h3>{title[locale]}</h3>
              <ol>
                {stages.map((stage, index) => (
                  <li key={stage.title.en}>
                    <details><summary><span className="flow-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{stage.title[locale]}</summary><p>{stage.detail[locale]}</p></details>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </section>
        {project.visuals && project.visuals.length > 1 && (
          <section className="section">
            <h2>{es ? "Interfaces del producto" : "Product interfaces"}</h2>
            <div className={`gallery ${project.theme}`}>{project.visuals.slice(1).map(({ src, alt }) => (
              <figure key={src}><div><Image src={src} alt={alt[locale]} fill sizes="(max-width: 380px) 75vw, 275px" /></div><figcaption>{alt[locale]}</figcaption></figure>
            ))}</div>
          </section>
        )}
        <section className="section split"><h2>{labels.scope[locale]}</h2><div><p>{project.outcome[locale]}</p>{project.attribution && <p className="detail">{project.attribution[locale]}</p>}</div></section>
        {project.links && <section className="section split" id="evidence"><h2>{labels.evidence[locale]}</h2><ul className="evidence-links">
          {project.links.map(({ label, href }) => <li key={href}><a className="text-link" href={href}>{label[locale]} ↗</a></li>)}
        </ul></section>}
        <a className="next-case" href={localized(locale, `/projects/${next.slug}`)}><span className="eyebrow">{labels.next[locale]}</span><span>{next.name} <span aria-hidden="true">↗</span></span></a>
      </article>
    </Frame>
  );
}
