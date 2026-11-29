
import { notFound } from "next/navigation";
import { aiStories, education, experience, isLocale, labels, localized, site, skills } from "../data/portfolio";
import { pageMetadata } from "../data/metadata";
import { projects } from "../data/projects";
import { Frame, ProjectGrid } from "../ui";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return pageMetadata(locale, "", site.role[locale], site.intro[locale]);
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
      <div className="shell">
        <section className="hero" aria-labelledby="role">
          <div>
            <p className="eyebrow hero-name">{site.name}</p>
            <h1 id="role">{site.role[locale]}</h1>
            <p className="hero-subtitle">{site.headline[locale]}</p>
            <p className="hero-intro">{site.intro[locale]}</p>
            <div className="action-row">
              <a className="button primary" href="#work">{es ? "Ver proyectos" : "Explore my work"} <span aria-hidden="true">↓</span></a>
              <a className="button" href={`mailto:${site.email}`}>{labels.contact[locale]} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside className="hero-notes" aria-label={es ? "Datos profesionales" : "At a glance"}>
            <p className="availability"><span aria-hidden="true" />{site.availability[locale]}</p>
            <dl>
              <div><dt>{es ? "Ubicación" : "Based in"}</dt><dd>{site.location[locale]}</dd></div>
              <div><dt>{labels.experience[locale]}</dt><dd>{es ? "Más de 3 años" : "3+ years"}</dd></div>
              <div><dt>{es ? "Idiomas" : "Languages"}</dt><dd>{es ? "Español nativo · Inglés B2" : "Native Spanish · English B2"}</dd></div>
            </dl>
            <div className="social-links"><a href={site.github}>GitHub ↗</a><a href={site.linkedin}>LinkedIn ↗</a></div>
          </aside>
        </section>
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">{labels.selected[locale]}</h2><a className="text-link" href={localized(locale, "/projects")}>{labels.all[locale]} ↗</a></div>
          <ProjectGrid items={projects} locale={locale} />
        </section>
        <section className="section split" id="experience" aria-labelledby="experience-title">
          <div><h2 id="experience-title">{labels.experience[locale]}</h2><p className="section-deck">{es ? "De aplicaciones institucionales a infraestructura de pagos y agentes." : "From institutional applications to payment infrastructure and agents."}</p></div>
          <div className="timeline">
            {experience.map(({ company, role, dates, detail, slug }) => (
              <article key={company}>
                <p className="eyebrow date">{dates[locale]}</p>
                <h3>{company}</h3>
                <p className="job-title">{role[locale]}</p>
                <p>{detail[locale]}</p>
                {slug && <a className="text-link" href={localized(locale, `/projects/${slug}`)}>{labels.view[locale]} ↗</a>}
              </article>
            ))}
          </div>
        </section>
        <section className="section split" id="expertise" aria-labelledby="ai-title">
          <div><h2 id="ai-title">{labels.ai[locale]}</h2><p className="section-deck">{es ? "De la interpretación del modelo a una operación que el producto puede validar." : "From model interpretation to an operation the product can validate."}</p></div>
          <div className="stories">
            {aiStories.map(({ title, detail, cases }) => (
              <article key={title.en}><h3>{title[locale]}</h3><p>{detail[locale]}</p>
                {!!cases.length && <div className="story-links">{cases.map(([slug, name]) => <a key={slug} className="text-link" href={localized(locale, `/projects/${slug}`)}>{name} ↗</a>)}</div>}
              </article>
            ))}
          </div>
        </section>
        <section className="section split" aria-labelledby="stack-title">
          <h2 id="stack-title">{es ? "Competencias técnicas" : "Engineering toolkit"}</h2>
          <dl className="skills">{skills.map(([name, detail]) => <div key={name.en}><dt>{name[locale]}</dt><dd>{detail}</dd></div>)}</dl>
        </section>
        <section className="section split" id="about" aria-labelledby="about-title">
          <h2 id="about-title">{es ? "Formación y comunidad" : "Education & community"}</h2>
          <div className="stories">
            {education.map(([name, detail]) => <article key={name.en}><h3>{name[locale]}</h3><p>{detail[locale]}</p></article>)}
            <article><h3>Stellar Ambassador · BAF × Stellar, Bolivia</h3><p>{es ? "Oct 2026 – Actualidad. También participo en Stellar Elite Bolivia." : "Oct 2026 – Present. I also participate in Stellar Elite Bolivia."}</p><a className="text-link" href="https://stellar.org/community">{es ? "Comunidad Stellar" : "Stellar community"} ↗</a></article>
            <article><h3>{es ? "Exploraciones técnicas" : "Technical explorations"}</h3><p>{es ? "Adaptación de Polygon ID/ZK a React Native y Expo, prototipos de trazabilidad y activos del mundo real, trabajo académico con Python, pandas y aprendizaje automático, y familiaridad con Supabase." : "Polygon ID/ZK adaptation to React Native and Expo, traceability and real-world asset prototypes, academic work with Python, pandas and machine learning, and familiarity with Supabase."}</p>
              <a className="text-link" href="https://github.com/joseemen11/sezzle-fullstack-calculator">{es ? "Ejercicio público de ingeniería con React y Go" : "Public engineering exercise with React and Go"} ↗</a>
            </article>
          </div>
        </section>
        <section className="contact-block" id="contact" aria-labelledby="contact-title">
          <p className="eyebrow">{labels.contact[locale]}</p>
          <h2 id="contact-title">{es ? "Hablemos de tu equipo." : "Let’s talk about your team."}</h2>
          <p>{es ? "Me interesan oportunidades en Bolivia, LATAM y equipos remotos internacionales." : "I’m interested in roles in Bolivia, across LATAM and on international remote teams."}</p>
          <a className="button primary" href={`mailto:${site.email}`}>{site.email} ↗</a>
          <div className="social-links"><a href={site.github}>GitHub ↗</a><a href={site.linkedin}>LinkedIn ↗</a></div>
        </section>
      </div>
    </Frame>
  );
}
