
import { notFound } from "next/navigation";
import { aiStories, education, experience, isLocale, labels, localized, site, skills, t, type Locale } from "../data/portfolio";
import { pageMetadata } from "../data/metadata";
import { projects } from "../data/projects";
import { Frame, HeroEvidence, ProjectGrid } from "../ui";

type Props = { params: Promise<{ locale: string }> };

const aiFlow = [
  [t("Text or voice", "Texto o voz"), t("Synthetic input: “Prepare an order for three units of Demo A.”", "Entrada ficticia: «Prepara un pedido de tres unidades de Demo A».")],
  [t("Model interpretation", "Interpretación del modelo"), t("OpenAI or Gemini proposes a structured intent with a product and quantity.", "OpenAI o Gemini propone una intención estructurada con producto y cantidad.")],
  [t("Policy and approval", "Políticas y aprobación"), t("The application checks permissions and requests human approval when required.", "La aplicación comprueba permisos y pide aprobación humana cuando corresponde.")],
  [t("Domain execution", "Ejecución de negocio"), t("The domain service checks stock and applies its rules before writing.", "El servicio de dominio verifica el stock y aplica sus reglas antes de escribir.")],
  [t("Verified result", "Resultado verificado"), t("The application returns the recorded result and preserves an audit trail.", "La aplicación devuelve el resultado registrado y conserva un rastro de auditoría.")],
];

const aiTags = [
  t("OpenAI · Gemini · Audio · Tool execution", "OpenAI · Gemini · Audio · Ejecución de herramientas"),
  t("SDK · MCP · x402", "SDK · MCP · x402"),
  t("Gemini · OCR · Images", "Gemini · OCR · Imágenes"),
  t("Codex · Claude · Human review", "Codex · Claude · Revisión humana"),
];
function SocialLinks() {
  return <div className="social-links"><a href={site.github}>GitHub ↗</a><a href={site.linkedin}>LinkedIn ↗</a></div>;
}

function AppliedAI({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <section className="section ai-section" id="expertise" aria-labelledby="ai-title">
      <div className="ai-lab">
        <div className="ai-intro">
          <p className="eyebrow">OpenAI · Gemini · MCP</p>
          <h2 id="ai-title">{labels.ai[locale]}</h2>
          <p>{es ? "Diseño agentes e integraciones multimodales con permisos, validación y revisión humana en las operaciones que la requieren." : "I design agents and multimodal integrations with permissions, validation and human review where the operation calls for it."}</p>
        </div>
        <div className="ai-flow">
          <p className="eyebrow">{es ? "Flujo conceptual · Datos ficticios" : "Conceptual flow · Synthetic data"}</p>
          <ol>
            {aiFlow.map(([title, detail], index) => (
              <li key={title.en}>
                <details name="agent-flow" open={index === 0}>
                  <summary><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>{title[locale]}</summary>
                  <p>{detail[locale]}</p>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="ai-signals">
        {aiStories.map(({ title, detail, cases }, index) => (
          <article key={title.en}>
            <h3>{title[locale]}</h3>
            <p>{detail[locale]}</p>
            <p className="tech">{aiTags[index][locale]}</p>
            {!!cases.length && <div className="story-links">{cases.map(([slug, name]) => <a key={slug} className="text-link" href={localized(locale, `/projects/${slug}`)}>{name} ↗</a>)}</div>}
          </article>
        ))}
      </div>
    </section>
  );
}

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
          <div className="hero-copy">
            <p className="availability"><span aria-hidden="true" />{site.availability[locale]}</p>
            <p className="hero-name">{site.name}</p>
            <h1 id="role">{site.role[locale]}</h1>
            <p className="hero-subtitle">{site.headline[locale]}</p>
            <p className="hero-intro">{site.intro[locale]}</p>
            <ul className="hero-facts">
              <li>{site.location[locale]}</li>
              <li>{es ? "Más de 3 años de experiencia" : "3+ years of experience"}</li>
              <li>{es ? "Español nativo · Inglés B2" : "Native Spanish · English B2"}</li>
            </ul>
            <div className="action-row">
              <a className="button primary" href="#work">{es ? "Ver proyectos" : "View projects"} <span aria-hidden="true">↓</span></a>
              <a className="button" href={`mailto:${site.email}`}>{es ? "Contactar" : "Contact me"} <span aria-hidden="true">↗</span></a>
            </div>
            <SocialLinks />
          </div>
          <HeroEvidence locale={locale} />
        </section>
        <section className="section" id="work" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">{labels.selected[locale]}</h2><a className="text-link" href={localized(locale, "/projects")}>{labels.all[locale]} ↗</a></div>
          <ProjectGrid items={projects} locale={locale} />
        </section>
        <AppliedAI locale={locale} />
        <section className="section" id="experience" aria-labelledby="experience-title">
          <div className="section-heading"><h2 id="experience-title">{labels.experience[locale]}</h2></div>
          <div className="timeline">
            {experience.map(({ company, role, dates, detail, slug }) => (
              <article key={company}>
                <p className="eyebrow date">{dates[locale]}</p>
                <div>
                  <h3>{company}</h3>
                  <p className="job-title">{role[locale]}</p>
                  <p>{detail[locale]}</p>
                  {slug && <a className="text-link" href={localized(locale, `/projects/${slug}`)}>{labels.view[locale]} ↗</a>}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="section" id="skills" aria-labelledby="stack-title">
          <div className="section-heading"><h2 id="stack-title">{es ? "Competencias técnicas" : "Engineering toolkit"}</h2></div>
          <dl className="skills">{skills.map(([name, detail]) => <div key={name.en}><dt>{name[locale]}</dt><dd>{detail}</dd></div>)}</dl>
        </section>
        <section className="section" id="about" aria-labelledby="about-title">
          <div className="section-heading"><h2 id="about-title">{es ? "Formación y comunidad" : "Education & community"}</h2></div>
          <div className="about-grid">
            <div className="about-panel">
              <h3>{es ? "Formación" : "Education"}</h3>
              {education.map(([name, detail]) => <article key={name.en}><h4>{name[locale]}</h4><p>{detail[locale]}</p></article>)}
            </div>
            <div className="about-panel">
              <h3>{es ? "Comunidad" : "Community"}</h3>
              <article><h4>Stellar Ambassador · BAF × Stellar, Bolivia</h4><p><time dateTime="2026-10-02">{es ? "2 oct 2026" : "Oct 2, 2026"}</time>{es ? " – Actualidad. También participo en Stellar Elite Bolivia." : " – Present. I also participate in Stellar Elite Bolivia."}</p><a className="text-link" href="https://stellar.org/community">{es ? "Comunidad Stellar" : "Stellar community"} ↗</a></article>
            </div>
            <article className="explorations"><h3>{es ? "Exploraciones técnicas" : "Technical explorations"}</h3><p>{es ? "Adaptación de Polygon ID/ZK a React Native y Expo, prototipos de trazabilidad y activos del mundo real, trabajo académico con Python, pandas y aprendizaje automático, y familiaridad con Supabase." : "Polygon ID/ZK adaptation to React Native and Expo, traceability and real-world asset prototypes, academic work with Python, pandas and machine learning, and familiarity with Supabase."}</p>
              <a className="text-link" href="https://github.com/joseemen11/sezzle-fullstack-calculator">{es ? "Ejercicio público de ingeniería con React y Go" : "Public engineering exercise with React and Go"} ↗</a>
            </article>
          </div>
        </section>
        <section className="contact-block" id="contact" aria-labelledby="contact-title">
          <div>
            <p className="eyebrow">{labels.contact[locale]}</p>
            <h2 id="contact-title">{es ? "Hablemos de tu equipo." : "Let’s talk about your team."}</h2>
            <p>{es ? "Me interesan oportunidades en Bolivia, LATAM y equipos remotos internacionales." : "I’m interested in roles in Bolivia, across LATAM and on international remote teams."}</p>
          </div>
          <div><a className="button primary" href={`mailto:${site.email}`}>{site.email} ↗</a><SocialLinks /></div>
        </section>
      </div>
    </Frame>
  );
}
