
import Link from "next/link";
import { notFound } from "next/navigation";
import { aiSpecialties, education, experience, isLocale, labels, localized, site, skills } from "../data/portfolio";
import { pageMetadata } from "../data/metadata";
import { projects } from "../data/projects";
import { ExternalLink, Frame, ProjectGrid } from "../ui";
import { HeroArtwork } from "../hero-artwork";

type Props = { params: Promise<{ locale: string }> };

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
          <div className="section-heading">
            <h2 id="work-title">{labels.selected[locale]}</h2>
            <Link className="text-link" href={localized(locale, "/projects")}>{labels.all[locale]} →</Link>
          </div>
          <ProjectGrid items={projects.filter(({ featured }) => featured)} locale={locale} />
        </section>

        <section className="section home-split" id="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">{labels.experience[locale]}</h2>
          <div className="timeline">
            {experience.map(({ company, role, dates, detail, slug }) => (
              <article key={company}>
                <p className="date">{dates[locale]}</p>
                <div>
                  <h3>{slug ? <Link href={localized(locale, `/projects/${slug}`)}>{company} <span aria-hidden="true">→</span></Link> : company}</h3>
                  <p className="job-title">{role[locale]}</p>
                  <p>{detail[locale]}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div>
          <section className="section specialization" id="expertise" aria-labelledby="ai-title">
            <h2 id="ai-title">{es ? "Ingeniería de IA y automatización" : "AI Engineering & Automation"}</h2>
            <dl className="specialties">
              {aiSpecialties.map(({ title, detail }) => (
                <div key={title.en}><dt>{title[locale]}</dt><dd>{detail[locale]}</dd></div>
              ))}
            </dl>
          </section>

          <section className="section home-split profile-section" id="about" aria-labelledby="about-title">
            <h2 id="about-title">{labels.about[locale]}</h2>
            <div className="about-copy">
              <p>{es ? "Soy ingeniero de software en La Paz, Bolivia. Trabajo en productos web y móviles de punta a punta y colaboro con equipos en decisiones de arquitectura, seguridad y entrega." : "I’m a software engineer based in La Paz, Bolivia. I build web and mobile products end to end and collaborate with teams on architecture, security and delivery."}</p>
              <div className="profile-facts">
                <div>
                  <h3>{es ? "Formación" : "Education"}</h3>
                  <ul className="education">
                    {education.map(([name, detail]) => <li key={name.en}><strong>{name[locale]}</strong><br />{detail[locale]}</li>)}
                  </ul>
                </div>
                <div>
                  <h3>{es ? "Comunidad y liderazgo" : "Community & leadership"}</h3>
                  <p><ExternalLink locale={locale} href="https://stellar.org/community">Stellar Ambassador</ExternalLink> · BAF × Stellar, Bolivia · <time dateTime="2026-10-02">{es ? "Desde el 2 de octubre de 2026" : "Since October 2, 2026"}</time></p>
                  <p>{es ? "Participo en Stellar Elite Bolivia. Lidero decisiones técnicas y colaboro con otros desarrolladores." : "I participate in Stellar Elite Bolivia, lead technical decisions and collaborate with other developers."}</p>
                  <h3>{es ? "Idiomas" : "Languages"}</h3>
                  <p>{es ? "Español nativo · Inglés B2" : "Native Spanish · English B2"}</p>
                </div>
              </div>
              <div id="skills">
                <h3>{es ? "Competencias técnicas" : "Technical skills"}</h3>
                <dl className="skills">{skills.map(([name, detail]) => (
                  <div key={name.en}><dt>{name[locale]}</dt><dd>{typeof detail === "string" ? detail : detail[locale]}</dd></div>
                ))}</dl>
                <ExternalLink locale={locale} href="https://github.com/joseemen11/sezzle-fullstack-calculator">{es ? "Ejercicio de ingeniería con React y Go" : "React and Go engineering exercise"}</ExternalLink>
              </div>
            </div>
          </section>
        </div>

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
