
import { t, type Text } from "./portfolio";

type Visual = { src: string; alt: Text };
type Story = { title: Text; detail: Text };
type Flow = { title: Text; stages: Story[] };
export type Project = {
  slug: string; name: string; title: Text; category: Text; credit: Text; summary: Text;
  theme: string; preview: Text; stack: string[]; highlights?: string[]; featured?: boolean; logo?: { src: string; width: number; height: number }; visuals?: Visual[];
  contribution: Text; decisions: Story[]; flows: Flow[]; outcome: Text; attribution?: Text;
  links?: { label: Text; href: string }[];
};

const story = (title: Text, detail: Text): Story => ({ title, detail });
const visual = (src: string, alt: Text): Visual => ({ src: `/projects/${src}`, alt });
const infra = "https://github.com/TilcAI/tilcai-infrastructure";

export const projects: Project[] = [
  {
    slug: "yuppi", name: "YUPPI", theme: "yuppi", featured: true, logo: { src: "/projects/yuppi/logo-original.png", width: 1600, height: 1600 },
    preview: t("Enterprise AI agent platform for automating business operations in natural language, with authorization and controlled execution.", "Plataforma empresarial de agentes inteligentes que automatiza operaciones comerciales en lenguaje natural, con autorización y ejecución controlada."),
    title: t("Enterprise AI agents for business operations", "Agentes inteligentes para operaciones empresariales"),
    category: t("Applied AI · Backend", "IA aplicada · Backend"),
    credit: t("Founder & Technical Lead · Sep 2026–Present", "Fundador y líder técnico · Sep 2026–Actualidad"),
    summary: t("How do you turn a voice note into a business operation with the same guarantees as a conventional API request? YUPPI interprets requests and applies business rules before an operation can change data.", "¿Cómo convertir una nota de voz en una operación comercial con las mismas garantías de una petición a una API? YUPPI interpreta la solicitud y aplica las reglas de negocio antes de modificar datos."),
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Drizzle", "OpenAI / Gemini", "WhatsApp Cloud API"],
    highlights: ["TypeScript", "NestJS", "PostgreSQL"],
    contribution: t("I founded YUPPI and lead its architecture, backend, security, data governance and product development. The team shares work on channels, infrastructure, audio, design, operations and QA.", "Fundé YUPPI y lidero su arquitectura, backend, seguridad, gobernanza de datos y desarrollo de producto. El equipo comparte el trabajo en canales, infraestructura, audio, diseño, operaciones y QA."),
    decisions: [
      story(t("Separate interpretation from execution", "Separar interpretación y ejecución"), t("Interfaces for OpenAI and Gemini produce a structured intent. Domain tools validate its fields, evaluate membership and role, and ask for approval when needed. The provider interface lets the application test or swap model integrations independently.", "Las interfaces de OpenAI y Gemini producen una intención estructurada. Las herramientas de dominio validan sus campos, revisan la membresía y el rol y solicitan aprobación cuando corresponde. La interfaz permite probar o sustituir integraciones de modelos de forma independiente.")),
      story(t("Keep business rules in the domain", "Mantener las reglas de negocio en el dominio"), t("NestJS modules separate sales, stock, orders, reservations, quotes, procurement, collections, assignments and financial records. Memberships, RBAC and PostgreSQL row-level security provide tenant boundaries.", "Los módulos de NestJS separan ventas, inventario, pedidos, reservas, cotizaciones, abastecimiento, cobros, asignaciones y registros financieros. Las membresías, RBAC y la seguridad por filas de PostgreSQL aíslan a cada empresa.")),
      story(t("Design for retries and review", "Diseñar para reintentos y revisión"), t("Transactions and concurrency controls protect stock and financial writes. Inbox and Outbox records let workers retry safely and keep an audit trail. Payment reconciliation can route a verification to a person.", "Las transacciones y los controles de concurrencia protegen el inventario y los registros financieros. Inbox y Outbox permiten reintentos idempotentes desde workers y conservan un rastro de auditoría. La conciliación puede derivar la verificación de un pago a una persona.")),
    ],
    flows: [{
      title: t("From conversation to audited operation", "De la conversación a la operación auditada"),
      stages: [
        story(t("Text or audio", "Texto o audio"), t("A channel such as WhatsApp Cloud API receives the request. Channel adapters keep the domain extensible.", "Un canal, como WhatsApp Cloud API, recibe la solicitud. Los adaptadores permiten extender el dominio a más canales.")),
        story(t("AI interpretation", "Interpretación con IA"), t("The application uses a provider interface to interpret the message.", "La aplicación usa una interfaz de proveedor para interpretar el mensaje.")),
        story(t("Structured intent", "Intención estructurada"), t("The model proposes an action and its parameters for validation.", "El modelo propone una acción y sus parámetros para validación.")),
        story(t("Policy & authorization", "Políticas y autorización"), t("The application checks membership, roles and operation rules for the current tenant.", "La aplicación comprueba la membresía, los roles y las reglas de operación de la empresa.")),
        story(t("Human confirmation", "Confirmación humana"), t("Operations requiring explicit approval wait for a person’s decision.", "Las operaciones que requieren aprobación explícita esperan la decisión de una persona.")),
        story(t("Domain services", "Servicios de dominio"), t("The proper module applies deterministic business rules, such as checking stock before placing an order.", "El módulo correspondiente aplica reglas deterministas; por ejemplo, comprueba el stock antes de registrar un pedido.")),
        story(t("Transactional data", "Datos transaccionales"), t("A transaction records the operation with idempotency and consistent state.", "Una transacción registra la operación de forma idempotente y mantiene el estado consistente.")),
        story(t("Response & audit", "Respuesta y auditoría"), t("A response and audit trail capture the validated outcome.", "La respuesta y el registro de auditoría reflejan el resultado validado.")),
      ],
    }],
    outcome: t("The case documents the agent architecture and local validation of permission checks, approval and safe retries. Product capabilities and channels follow their own rollout.", "El caso documenta la arquitectura de agentes y la validación local de permisos, aprobaciones y reintentos seguros. Las capacidades y los canales se habilitan por etapas."),
    attribution: t("The delivery process includes unit, integration and end-to-end tests, CI/CD and security review. The backend is private.", "El proceso de entrega incluye pruebas unitarias, de integración y de extremo a extremo, CI/CD y revisión de seguridad. El backend es privado."),
  },
  {
    slug: "tilcai", name: "TilcAI", theme: "tilcai", featured: true, logo: { src: "/projects/tilcai/logo.webp", width: 360, height: 138 },
    preview: t("Agentic payment infrastructure for programmable, cross-chain USDC payments between Avalanche and Stellar.", "Infraestructura de pagos para agentes con pagos programables y liquidación de USDC entre Avalanche y Stellar."),
    title: t("Agentic payment infrastructure", "Infraestructura de pagos para agentes"),
    category: t("Agentic systems · Payments", "Sistemas de agentes · Pagos"),
    credit: t("Technical Lead & Software Engineer · Sep 2026–Present", "Líder técnico e ingeniero de software · Sep 2026–Actualidad"),
    summary: t("TilcAI builds infrastructure for programmable agent payments. Authorization and spending policies are separate from payment verification and cross-chain settlement so each component can be secured and validated independently.", "TilcAI desarrolla infraestructura de pagos programables para agentes. La arquitectura separa autorización y políticas de gasto de la verificación y liquidación entre cadenas, para proteger y validar cada componente por separado."),
    stack: ["TypeScript", "Stellar / Soroban", "Avalanche / EVM", "USDC", "Circle CCTP V2", "OpenZeppelin Relayer", "x402", "MCP"],
    highlights: ["Stellar / Soroban", "Avalanche / EVM", "Circle CCTP V2", "x402"],
    contribution: t("I helped design the architecture from the start and developed the infrastructure with the team. My public contributions cover CCTP request bounds and fees, relayer readiness, offline CI, explicit release controls and versioned Stellar compatibility.", "Participé desde el inicio en el diseño de la arquitectura y desarrollé la infraestructura con el equipo. Mis aportes públicos cubren límites de solicitudes y comisiones CCTP, comprobaciones del relayer, CI sin red, controles de publicación y compatibilidad versionada con Stellar."),
    decisions: [
      story(t("Scope each payment component", "Delimitar el alcance de cada componente"), t("The architecture provides interfaces for SDK and MCP clients, identity, accounts and spending policies. x402 is documented in testnet. Account and passkey work also has testnet verification. The QR flow is a mock.", "La arquitectura incluye interfaces para clientes SDK y MCP, identidad, cuentas y políticas de gasto. x402 está documentado en testnet. Las cuentas y passkeys también cuentan con verificación en testnet. El QR es una simulación.")),
      story(t("Validate predictable failures early", "Detectar fallos previsibles temprano"), t("Bounded provider requests and fee checks keep inconsistent inputs out of the payment path. Environment and relayer checks, offline CI and versioned network compatibility make changes easier to verify before release.", "Las solicitudes acotadas a proveedores y la validación de comisiones evitan que entradas inconsistentes lleguen al flujo de pago. Las comprobaciones de entorno y relayer, el CI sin red y la compatibilidad versionada permiten verificar cambios antes de publicar.")),
    ],
    flows: [
      {
        title: t("Logical flow · design and integration", "Flujo lógico · diseño e integración"),
        stages: [
          story(t("Agent", "Agente"), t("An agent proposes a purchase from a business.", "Un agente propone una compra a una empresa.")),
          story(t("SDK / MCP", "SDK / MCP"), t("Client interfaces describe the intended integration. Components are at different stages.", "Las interfaces de cliente describen la integración prevista. Los componentes tienen distintos niveles de avance.")),
          story(t("Authorization", "Autorización"), t("The intended flow checks programmatic identity and spending policy.", "El flujo previsto comprueba la identidad programática y la política de gasto.")),
          story(t("Payment verification", "Verificación de pago"), t("Verification depends on the selected rail and environment.", "La verificación depende del riel y del entorno elegidos.")),
          story(t("Receipt", "Comprobante"), t("A receipt is the logical record for the business to reconcile.", "El comprobante es el registro lógico a conciliar por la empresa.")),
        ],
      },
      {
        title: t("Documented mainnet rail", "Riel documentado en mainnet"),
        stages: [
          story(t("USDC on Avalanche", "USDC en Avalanche"), t("The documented settlement started on Avalanche C-Chain.", "La liquidación documentada comenzó en Avalanche C-Chain.")),
          story(t("Circle CCTP V2", "Circle CCTP V2"), t("The settlement used the cross-chain USDC rail.", "La liquidación utilizó el riel de USDC entre cadenas.")),
          story(t("Stellar", "Stellar"), t("The team documented receipt on Stellar mainnet on October 10, 2026.", "El equipo documentó la recepción en Stellar mainnet el 10 de octubre de 2026.")),
        ],
      },
    ],
    outcome: t("The team documented an Avalanche → Stellar mainnet settlement on October 10, 2026. That cross-chain rail is the mainnet component documented here. SDK, MCP and authorization are at different stages of implementation and integration.", "El equipo documentó una liquidación Avalanche → Stellar en mainnet el 10 de octubre de 2026. Ese riel entre cadenas es el componente mainnet documentado en este caso. SDK, MCP y autorización están en distintas etapas de implementación e integración."),
    links: [
      { label: t("Infrastructure repository", "Repositorio de infraestructura"), href: infra },
      ...[
        [55, t("CCTP request & fee validation", "Validación de solicitudes y comisiones CCTP")],
        [56, t("Relayer checks", "Comprobaciones del relayer")],
        [57, t("Offline CI gate", "Control CI sin red")],
        [58, t("Release controls", "Controles de publicación")],
        [59, t("Stellar compatibility", "Compatibilidad con Stellar")],
      ].map(([id, label]) => ({ label: label as Text, href: `${infra}/pull/${id}` })),
      { label: t("Company on LinkedIn", "Empresa en LinkedIn"), href: "https://www.linkedin.com/company/tilcai/home/" },
    ],
  },
  {
    slug: "blockchain-electoral-platform", name: "Tu Voto Decide", theme: "voto", featured: true, logo: { src: "/projects/tu-voto-decide/logo.png", width: 240, height: 80 },
    preview: t("Connects web and mobile workflows with structured extraction from records.", "Conecta flujos web y móviles con extracción estructurada de actas."),
    title: t("Institutional and electoral platform", "Plataforma institucional y electoral"),
    category: t("Full-stack · Multimodal AI", "Full-stack · IA multimodal"),
    credit: t("Full-Stack Developer · Software Blockchain SRL", "Desarrollador full-stack · Software Blockchain SRL"),
    summary: t("A web and mobile platform for institutional workflows, with digital identity, QR payments and structured extraction from images of electoral records.", "Plataforma web y móvil para flujos institucionales, con identidad digital, pagos QR y extracción estructurada desde imágenes de actas."),
    stack: ["Next.js", "React Native / Expo", "NestJS", "Gemini", "AWS ElastiCache / Redis", "Redux / RTK Query", "MongoDB", "Solidity", "Polygon ID", "AWS SES", "FCM", "Jest", "Vitest"],
    highlights: ["Next.js", "Expo", "NestJS", "Gemini"],
    visuals: [
      visual("tu-voto-decide/screen-dashboard.jpg", t("Dashboard with record capture and attestation actions", "Panel con acciones de captura y atestiguación de actas")),
      visual("tu-voto-decide/screen-reward-detail.png", t("Reward detail screen", "Pantalla de detalle de recompensa")),
      visual("tu-voto-decide/screen-table-detail.png", t("Product notifications", "Notificaciones del producto")),
      visual("tu-voto-decide/screen-app-home.png", t("Tu Voto Decide mobile home", "Inicio móvil de Tu Voto Decide")),
    ],
    contribution: t("I worked on Figma and UX, web, mobile and backend, including personal and institutional contexts, roles, memberships, institutional wallet flows and initial contract and application integrations.", "Trabajé en Figma y UX, web, móvil y backend, incluidos los contextos personal e institucional, roles, membresías, flujos de billetera institucional y la integración inicial entre contratos y aplicaciones."),
    decisions: [
      story(t("Images to structured fields", "De imágenes a campos estructurados"), t("I integrated Gemini to extract typed fields from electoral record images for the capture workflow. This was application-level multimodal integration.", "Integré Gemini para extraer campos estructurados de imágenes de actas en el flujo de captura. La integración multimodal se hizo a nivel de aplicación.")),
      story(t("Responsiveness and asynchronous operations", "Capacidad de respuesta y operaciones asíncronas"), t("I worked on cache-aside with ElastiCache/Redis, rate limiting, stateless session handling and caching queries, leaderboards and geographic data. Workers, retries and reconciliation handled UserOperations and payment state.", "Trabajé con cache-aside en ElastiCache/Redis, límites de solicitudes, sesiones sin estado y caché para consultas, clasificaciones y datos geográficos. Workers, reintentos y conciliación gestionaban UserOperations y el estado de pagos.")),
      story(t("Mobile delivery", "Entrega móvil"), t("I helped move React Native CLI to Expo and npm to pnpm, worked on iOS configuration and integrated communications through SES and FCM.", "Participé en la migración de React Native CLI a Expo y de npm a pnpm, trabajé en la configuración de iOS e integré comunicaciones mediante SES y FCM.")),
    ],
    flows: [{ title: t("Application services", "Servicios de aplicación"), stages: [
      story(t("Web & mobile", "Web y móvil"), t("Next.js and React Native serve institutional and personal workflows.", "Next.js y React Native sirven flujos institucionales y personales.")),
      story(t("NestJS API", "API NestJS"), t("The backend resolves membership, permissions and the current institution.", "El backend resuelve la membresía, los permisos y la institución en uso.")),
      story(t("Integrations", "Integraciones"), t("Gemini extracts fields; workers reconcile payment and contract activity.", "Gemini extrae campos y los workers concilian la actividad de pagos y contratos.")),
    ] }],
    outcome: t("Testing and production debugging covered institutional and application integrations. The gallery documents the interface. Election outcomes are outside the scope of this case.", "Las pruebas y la resolución de errores en producción cubrieron integraciones institucionales y de aplicación. La galería documenta la interfaz. Los resultados electorales quedan fuera del alcance del caso."),
    attribution: t("Contract and token work later evolved with another team member.", "El trabajo de contratos y tokens fue ampliado posteriormente por otro integrante del equipo."),
    links: [{ label: t("Tu Voto Decide on Google Play", "Tu Voto Decide en Google Play"), href: "https://play.google.com/store/apps/details?id=com.tuvotodecide" }],
  },
  {
    slug: "wira-wallet", name: "Wira Wallet", theme: "wira", featured: true, logo: { src: "/projects/wira/logo.png", width: 407, height: 123 },
    preview: t("Combines mobile identity onboarding, smart accounts and guardian recovery.", "Combina el alta de identidad móvil, cuentas inteligentes y recuperación por guardianes."),
    title: t("Mobile engineering and digital identity", "Ingeniería móvil e identidad digital"),
    category: t("Mobile · Identity", "Móvil · Identidad"),
    credit: t("Full-Stack Developer · Software Blockchain SRL", "Desarrollador full-stack · Software Blockchain SRL"),
    summary: t("A mobile wallet that combines self-sovereign identity, smart accounts and non-custodial recovery.", "Billetera móvil que combina identidad autosoberana, cuentas inteligentes y recuperación sin custodia."),
    stack: ["React Native / Expo", "NestJS", "GraphQL", "Solidity", "Gemini", "Polygon ID / iden3", "ZK", "Ceramic", "Lit Protocol", "Keystore / Keychain"],
    highlights: ["React Native", "GraphQL", "Gemini", "Polygon ID"],
    visuals: [
      visual("wira/screen-wallet-home-public.jpg", t("Wira Wallet mobile account home", "Inicio de cuenta móvil de Wira Wallet")),
      visual("wira/screen-recovery.jpg", t("Wallet recovery options", "Opciones de recuperación de la billetera")),
      visual("wira/screen-payment-action.jpg", t("Payment and collection actions", "Acciones de pago y cobro")),
    ],
    contribution: t("I worked on the initial architecture and implementation of smart accounts and guardian recovery, NestJS/GraphQL integration, React Native onboarding and identity infrastructure.", "Trabajé en la arquitectura e implementación inicial de cuentas inteligentes y recuperación por guardianes, la integración NestJS/GraphQL, el registro en React Native y la infraestructura de identidad."),
    decisions: [
      story(t("Device security and recovery", "Seguridad del dispositivo y recuperación"), t("I worked on PIN onboarding, Keystore/Keychain storage and guardian-based smart account recovery so app access and account recovery could follow different rules.", "Trabajé en el registro con PIN, el almacenamiento con Keystore/Keychain y la recuperación de cuentas por guardianes, para que el acceso a la app y la recuperación siguieran reglas distintas.")),
      story(t("Multimodal identity onboarding", "Registro de identidad con extracción multimodal"), t("I worked with Gemini OCR during onboarding and with Polygon ID / iden3 and ZK flows. Ceramic and Lit were part of the decentralized identity work.", "Trabajé con Gemini OCR durante el registro y con flujos de Polygon ID / iden3 y ZK. Ceramic y Lit formaron parte del trabajo de identidad descentralizada.")),
    ],
    flows: [{ title: t("Mobile onboarding and account", "Registro móvil y cuenta"), stages: [
      story(t("React Native app", "App React Native"), t("The mobile experience collects onboarding input and uses device storage patterns.", "La experiencia móvil recoge los datos de alta y aplica patrones de almacenamiento del dispositivo.")),
      story(t("Identity integrations", "Integraciones de identidad"), t("OCR supports capture. Identity and credential flows use Polygon ID / iden3.", "OCR apoya la captura. Los flujos de identidad y credenciales usan Polygon ID / iden3.")),
      story(t("Smart account", "Cuenta inteligente"), t("The initial design includes guardian-based recovery.", "El diseño inicial incluye recuperación por guardianes.")),
    ] }],
    outcome: t("The published Android listing documents the wallet product. My contributions focused on the early account and recovery flows and mobile identity integration.", "La ficha pública de Android documenta el producto. Mis aportes se centraron en los flujos iniciales de cuenta y recuperación y en la integración de identidad móvil."),
    attribution: t("A teammate later improved and deployed additional contract functionality and app-to-contract flows.", "Otro integrante del equipo amplió y desplegó posteriormente funcionalidades de contratos y flujos entre la app y los contratos."),
    links: [{ label: t("Wira Wallet on Google Play", "Wira Wallet en Google Play"), href: "https://play.google.com/store/apps/details?id=com.wirawallet" }],
  },
  {
    slug: "potosi-web3-investment", name: "Potosí", theme: "potosi",
    preview: t("Implements campaign, investment and withdrawal flows with wallet integration.", "Implementa flujos de campañas, inversión y retiros con integración de billeteras."),
    title: t("Frontend and financial product engineering", "Frontend e ingeniería de producto financiero"),
    category: t("Frontend · Financial product", "Frontend · Producto financiero"),
    credit: t("Frontend ownership · Software Blockchain SRL", "Responsable de frontend · Software Blockchain SRL"),
    summary: t("An investment and tokenization platform for mining-linked assets with campaign management, investments, DAO governance and withdrawals.", "Plataforma de inversión y tokenización de activos vinculados a minería, con gestión de campañas, inversiones, gobernanza DAO y retiros."),
    stack: ["Next.js", "React", "TypeScript", "MUI", "Redux Toolkit", "React Query", "MetaMask", "ethers", "Cypress", "Solidity"],
    highlights: ["Next.js", "TypeScript", "ethers", "Cypress"],
    contribution: t("I implemented the frontend, including Admin and Superadmin, investor workflows, REST integration and direct wallet-to-contract interactions. My Solidity contributions were partial.", "Implementé el frontend, incluidos Admin y Superadmin, los flujos de inversión, la integración REST y las interacciones directas entre billetera y contratos. Mi contribución a Solidity fue parcial."),
    decisions: [
      story(t("Model campaign and governance states", "Modelar estados de campaña y gobernanza"), t("The interface guides admins through configuring and publishing campaigns and investors through investments, milestone requests, voting and withdrawals.", "La interfaz guía a administradores en la configuración y publicación de campañas y a inversores en inversiones, solicitudes por hitos, votación y retiros.")),
      story(t("Reflect the transaction lifecycle", "Reflejar el ciclo de la transacción"), t("The frontend connects MetaMask, requests token approval, submits via ethers, waits for a receipt and aligns the UI with backend state.", "El frontend conecta MetaMask, solicita aprobación del token, envía mediante ethers, espera el comprobante y sincroniza la interfaz con el estado del backend.")),
    ],
    flows: [{ title: t("Investment workflow", "Flujo de inversión"), stages: [
      story(t("Admin & client", "Administración y cliente"), t("Next.js renders role-specific screens.", "Next.js presenta pantallas según el rol.")),
      story(t("REST and wallet", "REST y billetera"), t("The UI uses the REST API for product data and MetaMask and ethers for contract interactions.", "La interfaz usa la API REST para los datos del producto y MetaMask y ethers para interactuar con contratos.")),
      story(t("Team services", "Servicios del equipo"), t("Go, GORM and PostgreSQL were part of the team backend architecture.", "Go, GORM y PostgreSQL formaban parte de la arquitectura backend del equipo.")),
    ] }],
    outcome: t("Cypress E2E covered campaigns, withdrawals, authentication, forms and integration flows.", "Cypress cubrió con pruebas de extremo a extremo campañas, retiros, autenticación, formularios e integraciones."),
    attribution: t("My ownership was the frontend and application integrations. Go/GORM belonged to the team’s backend implementation.", "Mi responsabilidad fue el frontend y las integraciones de aplicación. Go/GORM correspondía a la implementación backend del equipo."),
  },
  {
    slug: "ecommerce-platform", name: "Multi-platform E-commerce", theme: "commerce",
    preview: t("Connects sellers, customers and admins with shared catalogue and order flows.", "Conecta vendedores, clientes y administradores mediante catálogo y pedidos."),
    title: t("Full-stack commerce across three roles", "Comercio electrónico full-stack para tres roles"),
    category: t("Full-stack · Commerce", "Full-stack · Comercio"),
    credit: t("Full-stack product contribution", "Contribución full-stack al producto"),
    summary: t("A commerce product for admins, customers and sellers covering catalogues, verification, shipments, promotions, quotes and orders.", "Producto de comercio para administradores, clientes y vendedores con catálogo, verificación, envíos, promociones, cotizaciones y pedidos."),
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Cordova", "Google Sign-In"],
    contribution: t("I worked across React/Next.js interfaces and Node.js flows for product administration, customer purchases and seller verification.", "Trabajé en interfaces React/Next.js y flujos Node.js para la administración de productos, compras y verificación de vendedores."),
    decisions: [
      story(t("Authentication beyond the WebView", "Autenticación fuera del WebView"), t("Google Sign-In opens outside the Cordova WebView, then hands the resulting session back to the hybrid app.", "Google Sign-In se abre fuera del WebView de Cordova y devuelve la sesión resultante a la aplicación híbrida.")),
      story(t("Different roles, shared catalogue", "Roles distintos sobre un catálogo compartido"), t("Administration manages product data and seller checks. Customers and sellers use role-specific flows for quotes, orders and shipping.", "La administración gestiona datos de productos y comprobaciones de vendedores. Clientes y vendedores usan flujos específicos para cotizaciones, pedidos y envíos.")),
    ],
    flows: [{ title: t("Hybrid authentication", "Autenticación híbrida"), stages: [
      story(t("Cordova app", "App Cordova"), t("The hybrid app initiates sign-in.", "La aplicación híbrida inicia la autenticación.")),
      story(t("External Google Sign-In", "Google Sign-In externo"), t("A supported external context handles the identity step.", "Un contexto externo compatible gestiona el paso de identidad.")),
      story(t("Session handoff", "Transferencia de sesión"), t("The app resumes the workflow with the resulting session.", "La aplicación reanuda el flujo con la sesión resultante.")),
    ] }],
    outcome: t("Implemented the hybrid sign-in handoff alongside conventional web and backend commerce workflows.", "Implementé la transferencia de sesión híbrida junto con los flujos convencionales de comercio web y backend."),
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
