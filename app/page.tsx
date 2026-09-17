import Link from "next/link";
import { education, experience, homeStack, homeStackSecondary, profile, projects, technicalEdge } from "./data/portfolio";
import { ArrowIcon, ProjectCard, SectionHeading } from "./ui";

export default function Home() {
  const [tuVotoDecide, wiraWallet, ...secondaryProjects] = projects;

  return (
    <main className="home-page">
      <section className="hero section-shell" aria-labelledby="intro-title">
        <div className="hero-copy">
          <p className="eyebrow">{profile.name} · {profile.location}</p>
          <p className="hero-role">Full-Stack Developer</p>
          <h1 id="intro-title"><span>I build end-to-end products</span><span>across web, mobile and Web3.</span></h1>
          <p className="hero-signal">React · Next.js · React Native · Node.js · NestJS · Solidity · ZK</p>
          <p className="availability"><span aria-hidden="true" />{profile.availability}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">View selected work <ArrowIcon /></a>
            <a className="button button-secondary" href={profile.emailHref}>Email me <ArrowIcon /></a>
          </div>
        </div>
      </section>

      <section className="work-section" id="work" aria-labelledby="work-title">
        <div className="section-shell">
          <div className="work-intro">
            <div><p className="eyebrow" id="work-title">Selected work</p><p>Products built across web, mobile, backend and blockchain.</p></div>
            <Link href="/projects" className="text-link">All projects <ArrowIcon /></Link>
          </div>
          <div className="flagship-work">
            <ProjectCard project={tuVotoDecide} featured />
            <ProjectCard project={wiraWallet} featured />
          </div>
          <div className="secondary-work">
            {secondaryProjects.map((project) => <ProjectCard key={project.slug} project={project} />)}
          </div>
        </div>
      </section>

      <section className="edge-section" id="edge" aria-labelledby="edge-title">
        <div className="section-shell">
          <SectionHeading eyebrow="Technical edge" title="Complex systems, grounded in product delivery." id="edge-title" />
          <div className="edge-grid">
            {technicalEdge.map((edge) => (
              <article className="edge-card" key={edge.number}>
                <p className="edge-number">{edge.number}</p>
                <p className="edge-signal">{edge.signal}</p>
                <h3>{edge.title}</h3>
                <p>{edge.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work-with-section" aria-labelledby="work-with-title">
        <div className="section-shell">
          <SectionHeading eyebrow="Technical scope" title="What I work with." id="work-with-title" />
          <div className="work-with-grid">
            {homeStack.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
          <p className="work-with-secondary"><span>Also worked with:</span> {homeStackSecondary}</p>
        </div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="section-shell experience-education-grid">
          <article className="experience-card">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">{experience.company}</h2>
            <p className="experience-role">{experience.role} · 2024 — 2026</p>
            <p className="experience-summary">{experience.homeSummary}</p>
            <p className="experience-support">{experience.support}</p>
          </article>
          <article className="education-card" aria-labelledby="education-title">
            <p className="eyebrow">Education</p>
            <h2 id="education-title">Computer science & data.</h2>
            <div className="degree-list">
              {education.degrees.map((degree) => <div key={degree.title}><h3>{degree.title}</h3><p>{degree.detail}</p></div>)}
            </div>
            <p className="language-line"><span>Languages</span> {education.languages.join(" · ")}</p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="section-shell contact-grid contact-panel">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title">Have a product or engineering challenge?</h2>
            <p className="contact-copy">I&apos;m open to Full-Stack, Mobile and Web3 opportunities.</p>
          </div>
          <div className="contact-options" aria-label="Contact channels">
            <a href={profile.emailHref} aria-label={`Email ${profile.name}`}>Email me <span aria-hidden="true">→</span></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Open Jose Mendoza's LinkedIn profile in a new tab">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="Open Jose Mendoza's GitHub profile in a new tab">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </section>
    </main>
  );
}
