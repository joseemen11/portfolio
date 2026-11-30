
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
  headline: t("Backend & Architecture · Applied AI · Full-Stack · Web3", "Backend y arquitectura · IA aplicada · Full Stack · Web3"),
  intro: t(
    "I design and build software across web, mobile and backend systems, specializing in intelligent agents, secure architectures and programmable payment infrastructure.",
    "Diseño y desarrollo software web, móvil y backend, con especialización en agentes inteligentes, arquitecturas seguras e infraestructura de pagos programables."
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
    detail: t("Lead development of multi-tenant AI agents across product, backend and security.", "Lidero el desarrollo de agentes de IA multiempresa en producto, backend y seguridad."),
  },
  {
    company: "TilcAI", role: t("Technical Lead & Software Engineer", "Líder técnico e ingeniero de software"),
    dates: t("Sep 2026 – Present", "Sep 2026 – Actualidad"), slug: "tilcai",
    detail: t("Co-designed and built payment infrastructure, including validation and Stellar compatibility.", "Codiseñé y desarrollé infraestructura de pagos, incluida la validación y compatibilidad con Stellar."),
  },
  {
    company: "Software Blockchain SRL", role: t("Full-Stack Developer", "Desarrollador full-stack"),
    dates: t("Jul 2024 – Aug 2026", "Jul 2024 – Ago 2026"), slug: "blockchain-electoral-platform",
    detail: t("Designed and prototyped Tu Voto Decide in Figma, implemented full-stack web and mobile workflows for identity and payments, and mentored two developers.", "Diseñé y prototipé Tu Voto Decide en Figma, desarrollé flujos institucionales de identidad y pagos en web, móvil y backend, y acompañé a dos desarrolladores en formación."),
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

export const aiSpecialties = [
  {
    title: t("Agentic AI & process automation", "Sistemas de agentes y automatización de procesos"),
    detail: t("Agents that interpret requests and automate steps in business workflows.", "Agentes que interpretan solicitudes y automatizan pasos en procesos empresariales."),
  },
  {
    title: t("Production LLM integrations", "Integración de LLM en producción"),
    detail: t("OpenAI and Gemini APIs, with a provider-independent application layer.", "API de OpenAI y Gemini con una capa de aplicación independiente del proveedor."),
  },
  {
    title: t("Tool calling, MCP & authorization", "Llamadas a herramientas, MCP y autorización"),
    detail: t("Controlled tool execution with permissions and human approval where required.", "Ejecución controlada de herramientas con permisos y aprobación humana cuando corresponde."),
  },
  {
    title: t("Multimodal processing & structured outputs", "Procesamiento multimodal y salidas estructuradas"),
    detail: t("Text, images and audio, with OCR and structured extraction for records and identity.", "Texto, imágenes y audio, con OCR y extracción estructurada para actas e identidad."),
  },
  {
    title: t("AI-assisted engineering", "Ingeniería asistida por IA"),
    detail: t("Codex and Claude for implementation and review, with human validation and tests.", "Codex y Claude para implementar y revisar, con validación humana y pruebas."),
  },
  {
    title: t("Data science & machine learning", "Ciencia de datos y aprendizaje automático"),
    detail: t("Academic projects in data analysis and machine learning with Python and pandas.", "Proyectos académicos de análisis de datos y aprendizaje automático con Python y pandas."),
  },
];

export const skills = [
  ["backend", t("Backend & architecture", "Backend y arquitectura"), t("Node.js, NestJS, REST, GraphQL, workers, idempotency, multi-tenancy, provider adapters", "Node.js, NestJS, REST, GraphQL, procesos en segundo plano, idempotencia, aislamiento multiempresa, adaptadores de proveedores")],
  ["agents", t("AI engineering & automation", "Ingeniería de IA y automatización"), "OpenAI, Gemini, MCP, OCR, Python, pandas"],
  ["product", t("Frontend & product design", "Frontend y diseño de producto"), t("React, Next.js, TypeScript, JavaScript, Redux / RTK Query, Figma, UX/UI and prototyping", "React, Next.js, TypeScript, JavaScript, Redux / RTK Query, Figma, UX/UI y prototipado")],
  ["mobile", t("Mobile", "Desarrollo móvil"), "React Native, Expo, iOS / Android"],
  ["database", t("Databases & security", "Bases de datos y seguridad"), t("PostgreSQL, Drizzle, Redis / ElastiCache, MySQL, MongoDB, RBAC / RLS. Familiar with Supabase.", "PostgreSQL, Drizzle, Redis / ElastiCache, MySQL, MongoDB, RBAC / RLS. Familiaridad con Supabase.")],
  ["chain", t("Blockchain & fintech", "Blockchain y fintech"), "Stellar / Soroban, EVM, Solidity, Account Abstraction, UserOperations, ZK, CCTP, x402"],
  ["test", t("Testing & quality", "Pruebas y calidad"), "Jest, Vitest, React Testing Library, Cypress, Maestro"],
  ["deploy", t("DevOps & CI/CD", "DevOps y CI/CD"), "Docker, GitHub Actions, GitLab CI"],
] as const;
export const education = [
  [t("Data Science and Intelligent Technologies", "Ciencia de Datos y Tecnologías Inteligentes"), t("Master’s studies · UTO · 2024–Present · Thesis in progress", "Maestría · UTO · 2024–Actualidad · Tesis en curso")],
  [t("Computer Science", "Licenciatura en Informática"), t("UMSA · 2018–2024 · Coursework completed, Systems Engineering emphasis", "UMSA · 2018–2024 · Egresado, mención Ingeniería de Sistemas")],
] as const;
