
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiSpecialties, education, experience, isLocale, labels, localized, site, skills } from "../data/portfolio";
import { pageMetadata } from "../data/metadata";
import { projects } from "../data/projects";
import { HeroArtwork } from "../hero-artwork";
import { ExternalLink, Frame, ProjectGrid } from "../ui";

type Props = { params: Promise<{ locale: string }> };

const iconPaths = {
  agents: "M12 3v5m0 4v9M3 12h5m4 0h9M8 8h8v8H8z",
  extract: "M9 4H5v4m10-4h4v4M5 16v4h4m10-4v4h-4M8 12h8m-6-3h4m-4 6h4",
  education: "M2 9l10-5 10 5-10 5-10-5Zm5 3v5l5 3 5-3v-5m5-3v6",
  community: "M8 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-6h3a4 4 0 0 1 4 4v2",
  languages: "M3 5h12v10H9l-4 3v-3H3zm13 4h5v10h-2v3l-4-3h-3v-2M6 9h6m-6 3h4",
  backend: "M3 4h18v6H3zm0 10h18v6H3zM6 7h.01M6 17h.01M10 7h7m-7 10h7",
  product: "M3 4h18v16H3zM3 8h18M9 12l-3 2.5L9 17m6-5 3 2.5-3 2.5",
  mobile: "M8 2h8a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2 3h4m-3 14h2",
  database: "M4 6v12c0 2 3.6 4 8 4 1.1 0 2.1-.1 3-.3M20 6c0 2.2-3.6 4-8 4S4 8.2 4 6s3.6-4 8-4 8 1.8 8 4Zm0 0v5M4 12c0 2.2 3.6 4 8 4m5 0h5v5h-5zm1-1v-1a1.5 1.5 0 1 1 3 0v1",
  chain: "m8 12 4-4m-2-3 2-2a4.2 4.2 0 0 1 6 6l-2 2m-2 8-2 2a4.2 4.2 0 0 1-6-6l2-2m4 3 4-4",
  test: "M5 4h14v16H5zm3 8 2.5 2.5L16 9m-8 8h6",
  deploy: "M3 6h18M3 18h18M6 6v12m12 0V6M6 4v4m12 8v4m-8-7 2 2 4-4",
} as const;

function SectionIcon({ name }: { name: keyof typeof iconPaths }) {
  return (
    <svg className="section-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true" focusable="false">
      <path d={iconPaths[name]} stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "", `${site.role[locale]} — ${site.headline[locale]}`, site.intro[locale]);
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const es = locale === "es";
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role[locale],
    url: site.url,
    sameAs: [site.github, site.linkedin],
    knowsLanguage: ["es", "en"],
    homeLocation: { "@type": "Place", name: site.location[locale] },
  };

  return (
    <Frame locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <div className="home">
        <section className="hero" aria-labelledby="role">
          <div className="hero-copy">
            <p className="hero-name">{site.name}</p>
            <h1 id="role">{site.role[locale]}</h1>
            <p className="hero-subtitle">{site.headline[locale]}</p>
            <p className="hero-intro">{site.intro[locale]}</p>
            <div className="action-row">
              <a className="button primary" href="#work">{es ? "Ver proyectos" : "View projects"} <span aria-hidden="true">↓</span></a>
              <a className="button" href="#contact">{labels.contact[locale]}</a>
            </div>
          </div>
          <HeroArtwork />
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-heading work-heading">
            <h2 id="work-title">{labels.selected[locale]}</h2>
            <Link className="text-link" href={localized(locale, "/projects")}>{labels.all[locale]} →</Link>
          </div>
          <ProjectGrid items={projects.filter(({ featured }) => featured)} locale={locale} />
        </section>

        <section className="section experience-section" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">{labels.experience[locale]}</h2>
          <div className="timeline">
            {experience.map(({ company, role, dates, detail, slug }) => (
              <article key={company}>
                <header className="timeline-heading">
                  <h3>{slug ? <Link href={localized(locale, `/projects/${slug}`)}>{company} <span aria-hidden="true">→</span></Link> : company}</h3>
                  <p className="date">{dates[locale]}</p>
                </header>
                <p className="job-title">{role[locale]}</p>
                <p className="role-detail">{detail[locale]}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section specialization" id="expertise" aria-labelledby="ai-title">
          <h2 id="ai-title">{es ? "Ingeniería de IA y automatización" : "AI Engineering & Automation"}</h2>
          <div className="specialty-columns">
            {[aiSpecialties.slice(0, 3), aiSpecialties.slice(3)].map((group, column) => (
              <dl className="specialties" key={group[0].title.en}>
                {group.map(({ title, detail }, index) => (
                  <div key={title.en}>
                    <dt>{index === 0 && <SectionIcon name={column === 0 ? "agents" : "extract"} />}{title[locale]}</dt>
                    <dd>{detail[locale]}</dd>
                  </div>
                ))}
              </dl>
            ))}
          </div>
        </section>

        <section className="section profile-section" id="about" aria-labelledby="about-title">
          <div className="profile-heading">
            <h2 id="about-title">{labels.about[locale]}</h2>
            <p>{es ? "Soy ingeniero de software en La Paz, Bolivia. Trabajo en productos web y móviles de punta a punta y colaboro con equipos en decisiones de arquitectura, seguridad y entrega." : "I’m a software engineer based in La Paz, Bolivia. I build web and mobile products end to end and collaborate with teams on architecture, security and delivery."}</p>
          </div>
          <div className="profile-facts">
            <div className="profile-education">
              <h3><SectionIcon name="education" />{es ? "Formación" : "Education"}</h3>
              <ul className="education">
                {education.map(([name, detail]) => <li key={name.en}><strong>{name[locale]}</strong><br />{detail[locale]}</li>)}
              </ul>
            </div>
            <div>
              <h3><SectionIcon name="community" />{es ? "Comunidad y liderazgo" : "Community & leadership"}</h3>
              <div className="profile-ambassador">
                <ExternalLink locale={locale} href="https://stellar.org/community">Stellar Ambassador</ExternalLink>
                <p>BAF × Stellar, Bolivia · <time dateTime="2026-10-02">{es ? "Desde el 2 de octubre de 2026" : "Since October 2, 2026"}</time></p>
              </div>
              <p>{es ? "Participo en " : "I participate in "}<strong>Stellar Elite Bolivia</strong>{es ? ". Lidero decisiones técnicas y colaboro con otros desarrolladores." : ", lead technical decisions and collaborate with other developers."}</p>
            </div>
            <div>
              <h3><SectionIcon name="languages" />{es ? "Idiomas" : "Languages"}</h3>
              <dl className="profile-languages">
                <div><dt>{es ? "Español" : "Spanish"}</dt><dd>{es ? "Nativo" : "Native"}</dd></div>
                <div><dt>{es ? "Inglés" : "English"}</dt><dd>B2</dd></div>
              </dl>
            </div>
          </div>
        </section>

        <section id="skills" className="section skills-section" aria-labelledby="skills-title">
          <div className="section-heading skills-heading">
            <h2 id="skills-title">{es ? "Competencias técnicas" : "Technical Expertise"}</h2>
            <ExternalLink locale={locale} href="https://github.com/joseemen11/sezzle-fullstack-calculator">{es ? "Ejercicio de ingeniería con React y Go" : "React and Go engineering exercise"}</ExternalLink>
          </div>
          <dl className="skills">{skills.map(([icon, name, detail]) => (
            <div key={icon}>
              <dt><SectionIcon name={icon} />{name[locale]}</dt>
              <dd>{typeof detail === "string" ? detail : detail[locale]}</dd>
            </div>
          ))}</dl>
        </section>

        <section className="contact-block" id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">{es ? "Disponible para nuevas oportunidades" : "Open to new opportunities"}</h2>
            <p>{es ? "Empleo y contratos en Bolivia, LATAM y equipos remotos internacionales." : "Full-time and contract roles in Bolivia, LATAM and international remote teams."}</p>
          </div>
          <div className="contact-links">
            <a className="button primary" href={`mailto:${site.email}`}>{es ? "Escríbeme" : "Email me"}</a>
            <div className="social-links"><ExternalLink href={site.github} locale={locale}>GitHub</ExternalLink><ExternalLink href={site.linkedin} locale={locale}>LinkedIn</ExternalLink></div>
          </div>
        </section>
      </div>
    </Frame>
  );
}
