import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects, site } from "../../data/portfolio";
import { ArrowIcon, ProjectEvidence, TagList } from "../../ui";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? {
    title: project.title,
    description: project.summary,
    alternates: site.url ? { canonical: `/projects/${project.slug}` } : undefined,
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
    },
    twitter: {
      card: "summary",
      title: project.title,
      description: project.summary,
    },
  } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main className="case-study">
      <section className="section-shell case-hero">
        <Link className="back-link" href="/projects"><span aria-hidden="true">←</span> All projects</Link>
        <p className="eyebrow">Project {project.number} · {project.category}</p>
        <h1>{project.title}</h1>
        <p className="case-subtitle">{project.shortTitle}</p>
        <p className="case-summary">{project.summary}</p>
        <TagList tags={project.cardStack.slice(0, 5)} label={`${project.title} main technologies`} />
        {project.links && (
          <div className="project-links" aria-label="Confirmed public links">
            {project.links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label} <span aria-hidden="true">↗</span></a>)}
          </div>
        )}
      </section>

      <ProjectEvidence project={project} />

      <div className="section-shell case-content">
        <section className="case-section case-built" aria-labelledby="built-title">
          <div><p className="eyebrow">What I built</p><h2 id="built-title">Product flows, made concrete.</h2></div>
          <ul className="detail-list">
            {project.whatIBuilt.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="case-section case-role" aria-labelledby="role-title">
          <div><p className="eyebrow">{project.roleLabel}</p><h2 id="role-title">Clear ownership.</h2></div>
          <div>
            <ul className="detail-list">
              {project.role.map((item) => <li key={item}>{item}</li>)}
            </ul>
            {project.attributionNote && <p className="attribution-note">{project.attributionNote}</p>}
          </div>
        </section>

        {project.architecture && (
          <section className="case-section case-architecture" aria-labelledby="architecture-title">
            <div><p className="eyebrow">System architecture</p><h2 id="architecture-title">Product and system context.</h2></div>
            <div>
              <div className="architecture-flow" aria-label="System architecture flow">
                <span>{project.architecture[0]}</span><ArrowIcon /><span>{project.architecture[1]}</span><ArrowIcon /><span>{project.architecture[2]}</span><ArrowIcon /><span>{project.architecture[3]}</span>
              </div>
              <div className="architecture-flow architecture-flow-contracts">
                <span>{project.architecture[0]}</span><ArrowIcon /><span>{project.architecture[4]}</span><ArrowIcon /><span>{project.architecture[5]}</span>
              </div>
              <p className="attribution-note">{project.architectureNote}</p>
            </div>
          </section>
        )}

        <section className="case-section case-highlights" aria-labelledby="highlights-title">
          <div><p className="eyebrow">Engineering highlights</p><h2 id="highlights-title">The decisions behind the interface.</h2></div>
          <div className="stories-list">
            {project.engineeringStories.map((story, index) => (
              <article key={story.title}>
                <span aria-hidden="true">0{index + 1}</span>
                <div><h3>{story.title}</h3><p>{story.description}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="case-section case-stack" aria-labelledby="stack-title">
          <div><p className="eyebrow">My stack</p><h2 id="stack-title">Technologies used in this work.</h2></div>
          <div>
            <TagList tags={project.stack} label={`${project.title} technology stack`} />
            {project.testing && <p className="testing-note">{project.testing}</p>}
          </div>
        </section>
      </div>
    </main>
  );
}
