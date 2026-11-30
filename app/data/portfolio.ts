
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export type Text = Readonly<Record<Locale, string>>;
export const t = (en: string, es: string): Text => ({ en, es });

export function isLocale(value: string): value is Locale {
  return value === "en" || value === "es";
}

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://jose-mendoza-portfolio.vercel.app").replace(/\/$/, ""),
  name: "Jose Mendoza",
  role: t("Software Engineer", "Ingeniero de software"),
  headline: t("Full-Stack · Applied AI · Backend Systems", "Full-stack · IA aplicada · Sistemas backend"),
  intro: t(
    "I build web, mobile and backend products that bring AI, intelligent agents and complex business workflows into everyday use.",
    "Diseño y desarrollo productos web, móviles y backend que integran IA, agentes inteligentes y operaciones empresariales complejas."
  ),
  location: t("La Paz, Bolivia", "La Paz, Bolivia"),
  availability: t("Open to full-time & contract roles", "Disponible para empleo y contratos"),
  email: "joseemendozaan1@gmail.com",
  github: "https://github.com/joseemen11",
  linkedin: "https://www.linkedin.com/in/jose-mendoza-dev/",
};

export const localized = (locale: Locale, path = "") => `/${locale}${path}`;

export const labels = {
  work: t("Work", "Proyectos"), experience: t("Experience", "Experiencia"),
  expertise: t("Expertise", "Especialización"), about: t("About", "Sobre mí"), contact: t("Contact", "Contacto"),
  selected: t("Selected work", "Proyectos destacados"),
  all: t("All projects", "Todos los proyectos"),
  view: t("Read case study", "Leer caso de estudio"),
  skip: t("Skip to content", "Saltar al contenido"),
  projectsIntro: t("Web, mobile, AI and payment systems. Each case explains my contribution, the engineering decisions and the scope of the evidence.", "Sistemas web, móviles, de IA y de pagos. Cada caso explica mi contribución, las decisiones técnicas y el alcance de la evidencia."),
  contribution: t("My contribution", "Mi contribución"),
  decisions: t("Engineering decisions", "Decisiones de ingeniería"),
  scope: t("Quality & outcome", "Calidad y resultados"),
  architecture: t("Architecture", "Arquitectura"),
  evidence: t("Public evidence", "Evidencia pública"),
  next: t("Next project", "Siguiente proyecto"),
  ai: t("Applied AI & Agentic Systems", "IA aplicada y sistemas de agentes"),
};

export const experience = [
  {
    company: "YUPPI", role: t("Founder & Technical Lead", "Fundador y líder técnico"),
    dates: t("Sep 2026 – Present", "Sep 2026 – Actualidad"), slug: "yuppi",
    detail: t("I lead architecture, backend, security, data governance and product development for multi-tenant AI agents. I collaborate with the team on channels, infrastructure, audio, design, operations and QA.", "Lidero la arquitectura, el backend, la seguridad, la gobernanza de datos y el desarrollo de producto para agentes de IA multiempresa. Colaboro con el equipo en canales, infraestructura, audio, diseño, operaciones y QA."),
  },
  {
    company: "TilcAI", role: t("Technical Lead & Software Engineer", "Líder técnico e ingeniero de software"),
    dates: t("Sep 2026 – Present", "Sep 2026 – Actualidad"), slug: "tilcai",
    detail: t("I helped design the initial architecture and implement payment infrastructure with the team. My contributions include payment validation, relayer checks, CI and compatibility across Stellar networks.", "Participé desde el inicio en el diseño de la arquitectura y en el desarrollo de la infraestructura de pagos con el equipo. Mis aportes incluyen validación de pagos, comprobaciones del relayer, CI y compatibilidad entre redes Stellar."),
  },
  {
    company: "Software Blockchain SRL", role: t("Full-Stack Developer", "Desarrollador full-stack"),
    dates: t("Jul 2024 – Aug 2026", "Jul 2024 – Ago 2026"), slug: "blockchain-electoral-platform",
    detail: t("Built institutional, identity and payment workflows across web, mobile and backend. Worked on multimodal document extraction, production debugging and test coverage. Coordinated and supported two developers in training for about three months.", "Desarrollé flujos institucionales, de identidad y de pagos en web, móvil y backend. Trabajé en extracción multimodal de documentos, resolución de errores en producción y cobertura de pruebas. Apoyé y coordiné a dos desarrolladores en formación durante unos tres meses."),
  },
  {
    company: "Noxun SRL", role: t("Frontend Developer", "Desarrollador frontend"),
    dates: t("Mar 2024 – Jun 2024", "Mar 2024 – Jun 2024"),
    detail: t("Built React interfaces and reusable components, and integrated them with product APIs.", "Construí interfaces y componentes reutilizables en React y los integré con las API del producto."),
  },
  {
    company: "Instituto Tecnológico Padre Sebastián Obermaier", role: t("Full-Stack Developer", "Desarrollador full-stack"),
    dates: t("Jun 2023 – Feb 2024", "Jun 2023 – Feb 2024"),
    detail: t("Developed an institutional academic management system with React, Node.js, REST APIs and MySQL.", "Desarrollé un sistema institucional de gestión académica con React, Node.js, API REST y MySQL."),
  },
];

export const aiStories = [
  {
    title: t("Governed agent execution", "Ejecución controlada de agentes"),
    detail: t("In YUPPI, provider adapters interpret text and audio into structured intents. Domain tools enforce permissions, require human confirmation when appropriate and execute business rules deterministically.", "En YUPPI, los adaptadores de proveedores convierten texto y audio en intenciones estructuradas. Las herramientas de dominio aplican permisos, solicitan confirmación humana cuando corresponde y ejecutan las reglas de negocio de forma determinista."),
    cases: [["yuppi", "YUPPI"]],
  },
  {
    title: t("Payments initiated by agents", "Pagos iniciados por agentes"),
    detail: t("TilcAI designs the SDK and MCP interfaces around programmatic authorization, spending policies and verifiable receipts. Those components have individual maturity levels. The documented mainnet milestone concerns the cross-chain rail.", "TilcAI plantea interfaces SDK y MCP con autorización programática, políticas de gasto y comprobantes verificables. Cada componente tiene su propio nivel de avance. El hito documentado en mainnet corresponde al riel entre cadenas."),
    cases: [["tilcai", "TilcAI"]],
  },
  {
    title: t("Multimodal extraction in products", "Extracción multimodal en productos"),
    detail: t("I integrated Gemini to extract structured fields from electoral record images in Tu Voto Decide and to support OCR in Wira’s mobile onboarding.", "Integré Gemini para extraer campos estructurados de imágenes de actas en Tu Voto Decide y para apoyar el reconocimiento de texto en el registro móvil de Wira."),
    cases: [["blockchain-electoral-platform", "Tu Voto Decide"], ["wira-wallet", "Wira Wallet"]],
  },
  {
    title: t("AI-assisted engineering", "Ingeniería asistida por IA"),
    detail: t("I use Codex and Claude to assist with implementation and review. I evaluate suggestions against product requirements and validate behavior with focused tests and integration checks. My applied AI work focuses on integrating models into software products.", "Uso Codex y Claude como apoyo en la implementación y revisión. Evalúo las sugerencias frente a los requisitos y compruebo el comportamiento con pruebas focalizadas y de integración. Mi trabajo en IA aplicada se centra en integrar modelos en productos de software."),
    cases: [],
  },
];

export const skills = [
  [t("Frontend & product", "Frontend y producto"), "React, Next.js, TypeScript, JavaScript, Redux / RTK Query, UX"],
  [t("Mobile", "Móvil"), "React Native, Expo, iOS / Android"],
  [t("Backend & APIs", "Backend y API"), "Node.js, NestJS, REST, GraphQL, workers"],
  [t("Data & security", "Datos y seguridad"), "PostgreSQL, Drizzle, Redis / ElastiCache, MySQL, MongoDB, RBAC / RLS"],
  [t("Applied AI", "IA aplicada"), "OpenAI, Gemini, MCP, OCR"],
  [t("Testing & delivery", "Pruebas y entrega"), "Jest, Vitest, React Testing Library, Cypress, Maestro, Docker, GitHub Actions, GitLab CI"],
  [t("Payments & Web3", "Pagos y Web3"), "Stellar / Soroban, EVM, Solidity, Account Abstraction, UserOperations, ZK, CCTP, x402"],
] as const;

export const education = [
  [t("Data Science and Intelligent Technologies", "Ciencia de Datos y Tecnologías Inteligentes"), t("Master’s studies · UTO · 2024–Present · Thesis in progress", "Maestría · UTO · 2024–Actualidad · Tesis en curso")],
  [t("Computer Science", "Licenciatura en Informática"), t("UMSA · 2018–2024 · Coursework completed, Systems Engineering emphasis", "UMSA · 2018–2024 · Egresado, mención Ingeniería de Sistemas")],
] as const;
