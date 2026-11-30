
import Image from "next/image";
import type { ReactNode } from "react";
import { labels, localized, site, t, type Locale } from "./data/portfolio";
import type { Project } from "./data/projects";
import { LocaleLink, MobileMenu, ThemePicker } from "./theme";

const nav = ["work", "expertise", "experience", "contact"] as const;

export function Frame({ locale, path = "", children }: { locale: Locale; path?: string; children: ReactNode }) {
  const home = localized(locale);
  const other = locale === "en" ? "es" : "en";
  const es = locale === "es";
  const links = nav.map((key) => <a key={key} href={`${home}#${key}`}>{key === "expertise" ? (es ? "IA aplicada" : "Applied AI") : labels[key][locale]}</a>);

  return (
    <>
      <a className="skip-link" href="#main-content">{labels.skip[locale]}</a>
      <header className="site-header">
        <div className="shell masthead">
          <a className="wordmark" href={home}><Image src="/jm.svg" alt="" width={36} height={36} unoptimized /> <span>{site.name}</span></a>
          <nav className="desktop-nav" aria-label={es ? "Principal" : "Main"}>{links}</nav>
          <div className="preferences">
            <LocaleLink href={localized(other, path)} locale={other} />
            <ThemePicker locale={locale} />
          </div>
          <MobileMenu label={es ? "Menú" : "Menu"} navigationLabel={es ? "Principal" : "Main"}>{links}</MobileMenu>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="shell site-footer">
        <a className="wordmark" href={home}>{site.name}</a>
        <span>{site.location[locale]}</span>
        <a href={`mailto:${site.email}`}>{labels.contact[locale]} ↗</a>
      </footer>
    </>
  );
}

const concepts = {
  yuppi: {
    stages: [t("Text or voice", "Texto o voz"), t("Structured intent", "Intención estructurada"), t("Review & execute", "Aprobar y ejecutar")],
    detail: [t("Input", "Entrada"), t("OpenAI / Gemini", "OpenAI / Gemini"), t("Domain rules", "Reglas de negocio")],
    note: t("The model proposes an intent. Domain services validate and write.", "El modelo propone una intención. Los servicios de dominio validan y escriben."),
  },
  tilcai: {
    stages: [t("Avalanche", "Avalanche"), t("Circle CCTP V2", "Circle CCTP V2"), t("Stellar", "Stellar")],
    detail: [t("USDC origin", "Origen USDC"), t("Cross-chain rail", "Riel entre redes"), t("Settlement", "Liquidación")],
    note: t("Documented mainnet settlement route.", "Ruta de liquidación documentada en mainnet."),
  },
};

export function ProjectVisual({ project, locale }: { project: Project; locale: Locale }) {
  const es = locale === "es";
  const concept = project.theme === "yuppi" || project.theme === "tilcai" ? concepts[project.theme] : null;

  return (
    <figure className={`project-visual ${project.theme}${concept ? " concept-cover" : ""}`}>
      <figcaption className="visual-brand">
        {project.logo ? <Image {...project.logo} alt={project.name} unoptimized /> : <span className="brand-text">{project.name}</span>}
        <span>{concept ? (es ? "Flujo conceptual" : "Conceptual flow") : (es ? "Interfaces del producto" : "Product interfaces")}</span>
      </figcaption>
      {concept ? (
        <>
          <ol className="concept-stages">
            {concept.stages.map((stage, index) => <li key={stage.en}><span>{concept.detail[index][locale]}</span><strong>{stage[locale]}</strong></li>)}
          </ol>
          <p className="concept-note">{concept.note[locale]}</p>
        </>
      ) : (
        <div className="screen-composition">
          {project.visuals?.slice(0, 3).map((visual) => (
            <div className="device-shot" key={visual.src}>
              <Image src={visual.src} alt={visual.alt[locale]} fill sizes="(max-width: 400px) 30vw, (max-width: 700px) 28vw, 155px" />
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}

export function HeroEvidence({ locale }: { locale: Locale }) {
  const es = locale === "es";
  return (
    <div className="hero-evidence">
      <div className="evidence-top">
        <span>{es ? "Aplicaciones en las que trabajé" : "Products I’ve worked on"}</span>
      </div>
      <div className="hero-products">
        <a href={localized(locale, "/projects/blockchain-electoral-platform")} className="hero-product voto">
          <span>Tu Voto Decide</span>
          <Image src="/projects/tu-voto-decide/screen-dashboard.png" alt={es ? "Inicio de la aplicación" : "App home screen"} width={195} height={420} sizes="(max-width: 680px) 37vw, 165px" />
        </a>
        <a href={localized(locale, "/projects/wira-wallet")} className="hero-product wira">
          <span>Wira Wallet</span>
          <Image src="/projects/wira/screen-wallet-home.jpg" alt={es ? "Inicio de la billetera" : "Wallet home screen"} width={215} height={420} sizes="(max-width: 680px) 37vw, 165px" />
        </a>
      </div>
      <a className="hero-flow" href="#expertise">
        <span>{es ? "Flujo conceptual de IA" : "Conceptual AI flow"}</span>
        <strong>{es ? "Intención → Aprobación → Ejecución" : "Intent → Approval → Execution"}</strong>
        <span className="hero-flow-arrow" aria-hidden="true">↓</span>
      </a>
    </div>
  );
}

export function ProjectGrid({ items, locale }: { items: Project[]; locale: Locale }) {
  return (
    <div className="work-grid">
      {items.map((project) => {
        const featured = Boolean(project.visuals || project.status);
        return (
          <article className={`work-card ${featured ? "has-visual" : "compact-card"}`} key={project.slug}>
            {featured && <ProjectVisual project={project} locale={locale} />}
            <div className="work-copy">
              <div className="work-meta"><span>{project.category[locale]}</span>{project.status && <span className="status">{project.status[locale]}</span>}</div>
              <h3>{project.name}</h3>
              <p className="work-title">{project.preview[locale]}</p>
              <p className="detail">{project.credit[locale]}</p>
              <ul className="tag-list" aria-label={locale === "es" ? "Tecnologías" : "Technologies"}>
                {(project.highlights || project.stack.slice(0, 4)).map((item) => <li key={item}>{item}</li>)}
              </ul>
              <a className="case-link" href={localized(locale, `/projects/${project.slug}`)} aria-label={`${labels.view[locale]} · ${project.name}`}>{labels.view[locale]} <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
