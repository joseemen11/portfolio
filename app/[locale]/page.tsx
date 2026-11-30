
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
            <div>
              <h3><SectionIcon name="education" />{es ? "Formación" : "Education"}</h3>
              <ul className="education">
                {education.map(([name, detail]) => <li key={name.en}><strong>{name[locale]}</strong><br />{detail[locale]}</li>)}
              </ul>
            </div>
            <div>
              <h3><SectionIcon name="community" />{es ? "Comunidad y liderazgo" : "Community & leadership"}</h3>
              <p><ExternalLink locale={locale} href="https://stellar.org/community">Stellar Ambassador</ExternalLink> · BAF × Stellar, Bolivia · <time dateTime="2026-10-02">{es ? "Desde el 2 de octubre de 2026" : "Since October 2, 2026"}</time></p>
              <p>{es ? "Participo en Stellar Elite Bolivia. Lidero decisiones técnicas y colaboro con otros desarrolladores." : "I participate in Stellar Elite Bolivia, lead technical decisions and collaborate with other developers."}</p>
            </div>
            <div>
              <h3><SectionIcon name="languages" />{es ? "Idiomas" : "Languages"}</h3>
              <dl className="profile-languages">
                <div><dt>{es ? "Español" : "Spanish"}</dt><dd>{es ? "Nativo" : "Native"}</dd></div>
                <div><dt>{es ? "Inglés" : "English"}</dt><dd>B2</dd></div>
              </dl>
            </div>
          </div>
          <div id="skills" className="skills-section">
            <h3>{es ? "Competencias técnicas" : "Technical skills"}</h3>
            <dl className="skills">{skills.map(([name, detail]) => (
              <div key={name.en}><dt>{name[locale]}</dt><dd>{typeof detail === "string" ? detail : detail[locale]}</dd></div>
            ))}</dl>
            <ExternalLink locale={locale} href="https://github.com/joseemen11/sezzle-fullstack-calculator">{es ? "Ejercicio de ingeniería con React y Go" : "React and Go engineering exercise"}</ExternalLink>
          </div>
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
