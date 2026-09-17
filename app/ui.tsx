import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import { BackToTopButton } from "./back-to-top";
import { profile, type Project } from "./data/portfolio";

export function ArrowIcon() {
  return <span className="arrow" aria-hidden="true">→</span>;
}

export function TagList({ tags, label = "Technologies" }: { tags: string[]; label?: string }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {tags.map((tag) => <li key={tag}>{tag}</li>)}
    </ul>
  );
}

export function SectionHeading({ eyebrow, title, action, id }: { eyebrow: string; title: string; action?: ReactNode; id: string }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visuals) {
    return (
      <div className="project-visual project-screens" aria-label={`${project.title} official application screenshots`}>
        <div className="screen-stack">
          {project.visuals.map((visual, index) => (
            <div className={`product-screen product-screen-${index + 1}`} key={visual.src}>
              <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 700px) 42vw, 23vw" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

export function ProjectEvidence({ project }: { project: Project }) {
  if (!project.visuals) return null;

  return (
    <figure className="section-shell case-evidence" aria-label={`${project.title} product evidence`}>
      <figcaption>Official product screenshots</figcaption>
      <div className="case-evidence-grid">
        {project.visuals.map((visual) => (
          <div className="case-evidence-screen" key={visual.src}>
            <Image src={visual.src} alt={visual.alt} fill sizes="(max-width: 480px) 68vw, (max-width: 700px) 28vw, 25vw" />
          </div>
        ))}
      </div>
    </figure>
  );
}

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  const visibleStack = featured ? (project.featuredLabels ?? project.cardStack.slice(0, 5)) : project.cardStack.slice(0, 5);
  const layoutClass = featured && project.visualAlignment === "left" ? "project-card-reversed" : "";

  return (
    <article className={`project-card ${featured ? "project-card-featured" : "project-card-compact"} ${layoutClass} ${project.visuals ? "" : "project-card-no-visual"}`}>
      <div className="project-card-copy">
        <p className="card-kicker"><span>{project.number}</span> {project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.shortTitle}</p>
        <p className="project-summary">{project.summary}</p>
        <TagList tags={visibleStack} label={`${project.title} key technologies`} />
        <Link className="project-link" href={`/projects/${project.slug}`} aria-label={`Explore the ${project.title} project`}>
          Explore project <ArrowIcon />
        </Link>
      </div>
      <ProjectVisual project={project} />
    </article>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header" id="top">
      <div className="nav-shell">
        <Link className="wordmark" href="/">{profile.name}</Link>
        <nav aria-label="Primary navigation">
          <Link href="/#work">Work</Link>
          <Link href="/projects">Projects</Link>
          <Link className="nav-experience" href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <p>© 2026 {profile.name} · {profile.location}</p>
        <BackToTopButton />
      </div>
    </footer>
  );
}
