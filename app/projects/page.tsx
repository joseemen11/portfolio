import type { Metadata } from "next";
import Link from "next/link";
import { additionalWork, projects, site, technicalFocus } from "../data/portfolio";
import { ProjectCard, SectionHeading, TagList } from "../ui";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected product engineering projects by Jose Mendoza.",
  alternates: site.url ? { canonical: "/projects" } : undefined,
  openGraph: {
    title: "Projects",
    description: "Selected product engineering projects by Jose Mendoza.",
  },
  twitter: {
    card: "summary",
    title: "Projects",
    description: "Selected product engineering projects by Jose Mendoza.",
  },
};

export default function ProjectsPage() {
  return (
    <main className="projects-page">
      <section className="section-shell projects-intro" aria-labelledby="projects-title">
        <Link className="back-link projects-home-link" href="/"><span aria-hidden="true">←</span> Home</Link>
        <p className="eyebrow">Work</p>
        <h1 id="projects-title">Projects</h1>
        <p>A selection of product work across web, mobile and Web3.</p>
      </section>

      <section className="section-shell projects-primary" aria-label="Projects">
        <div className="projects-stack">
          {projects.map((project, index) => <ProjectCard key={project.slug} project={project} featured={index < 2} />)}
        </div>
      </section>

      <section className="secondary-projects" aria-labelledby="additional-title">
        <div className="section-shell">
          <SectionHeading eyebrow="Additional work" title="Technical work beyond the core four." id="additional-title" />
          <div className="additional-grid">
            {additionalWork.map((item, index) => (
              <article className="additional-card" key={item.title}>
                <p className="edge-number">0{index + 1}</p>
                <p className="card-kicker">{item.kind}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <TagList tags={item.stack} label={`${item.title} technologies`} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-shell technical-scope-section" aria-labelledby="technical-scope-title">
        <details className="technical-scope">
          <summary id="technical-scope-title">
            <span>Technical focus</span>
            <span>Full technical scope <span aria-hidden="true">↓</span></span>
          </summary>
          <div className="technical-scope-grid">
            {technicalFocus.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <TagList tags={group.items} label={`${group.title} technologies`} />
              </article>
            ))}
          </div>
        </details>
      </section>
    </main>
  );
}
