export type Project = {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  cardStack: string[];
  roleLabel: string;
  role: string[];
  whatIBuilt: string[];
  engineeringStories: { title: string; description: string }[];
  stack: string[];
  architecture?: string[];
  architectureNote?: string;
  attributionNote?: string;
  testing?: string;
  links?: { label: string; href: string }[];
  featuredLabels?: string[];
  visuals?: { src: string; alt: string }[];
  visualAlignment?: "left" | "right";
};

type Profile = {
  name: string;
  location: string;
  email: string;
  emailHref: string;
  linkedin: string;
  github: string;
  availability: string;
};

// Set NEXT_PUBLIC_SITE_URL when the production domain is confirmed.
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const site = {
  name: "Jose Mendoza",
  description: "Portfolio of Jose Mendoza, a Full-Stack Developer building web, mobile, backend and Web3 products.",
  url: configuredSiteUrl,
};

const email = "joseemendozaan1@gmail.com";

export const profile: Profile = {
  name: "Jose Mendoza",
  location: "La Paz, Bolivia",
  email,
  emailHref: `mailto:${email}`,
  linkedin: "https://www.linkedin.com/in/jose-mendoza-dev/",
  github: "https://github.com/joseemen11",
  availability: "Open to full-time & contract opportunities",
};

export const homeStack = [
  { title: "Product", items: ["TypeScript", "JavaScript", "React", "Next.js"] },
  { title: "Mobile", items: ["React Native", "Expo", "Native iOS/Android integration"] },
  { title: "Backend", items: ["Node.js", "NestJS", "REST", "GraphQL"] },
  { title: "Web3", items: ["Solidity", "Smart Contracts", "Account Abstraction", "Smart Accounts", "Polygon ID", "ZK"] },
];

export const homeStackSecondary = "MongoDB · PostgreSQL · MySQL · Python · pandas · Docker · Jest · Vitest · Cypress · Maestro";

export const education = {
  degrees: [
    { title: "B.Sc. in Computer Science", detail: "Systems Engineering emphasis" },
    { title: "M.Sc. in Data Science and Intelligent Technologies", detail: "Thesis in progress" },
  ],
  languages: ["Spanish — Native", "English — Intermediate"],
};

export const projects: Project[] = [
  {
    slug: "blockchain-electoral-platform",
    number: "01",
    title: "Tu Voto Decide",
    shortTitle: "Blockchain Electoral Platform",
    category: "Flagship · Full-Stack",
    summary:
      "An end-to-end electoral platform spanning web, mobile, digital identity, institutional workflows and blockchain operations.",
    cardStack: ["Next.js", "React Native", "NestJS", "Account Abstraction", "Polygon ID", "Solidity"],
    featuredLabels: ["Web", "Mobile", "Backend", "Web3"],
    visuals: [
      { src: "/projects/tu-voto-decide/screen-dashboard.png", alt: "Tu Voto Decide electoral control dashboard" },
      { src: "/projects/tu-voto-decide/screen-table-search.png", alt: "Tu Voto Decide polling table search" },
      { src: "/projects/tu-voto-decide/screen-table-detail.png", alt: "Tu Voto Decide polling table information and record capture" },
    ],
    visualAlignment: "right",
    roleLabel: "My role & ownership",
    role: [
      "Figma and UX views, web frontend, mobile and backend work.",
      "Multi-institution context, roles, memberships and institutional wallet/application flows.",
      "Digital identity, QR payments, external integrations, testing and debugging.",
      "Initial smart-contract work and application-level blockchain architecture.",
    ],
    whatIBuilt: [
      "Personal and institutional account contexts.",
      "Asynchronous blockchain operation handling and worker logic.",
      "Digital identity, QR payment, token and NFT participation flows.",
      "Mobile preparation, including iOS configuration work.",
    ],
    engineeringStories: [
      {
        title: "Context across institutions",
        description: "Designed product flows around personal and institutional account contexts, roles and memberships.",
      },
      {
        title: "Asynchronous operations",
        description: "Handled UserOperations with worker logic and reconciliation in the application flow.",
      },
      {
        title: "Identity and participation",
        description: "Connected digital identity and ZK-related integrations with QR payments, tokens and NFT participation.",
      },
    ],
    stack: [
      "Next.js", "React", "TypeScript", "React Native", "Expo", "Redux / RTK Query", "NestJS", "MongoDB / Mongoose", "Solidity", "Smart Accounts", "Account Abstraction", "UserOperations", "Polygon ID", "IPFS / Pinata", "Jest", "Vitest", "FCM", "AWS SES",
    ],
    attributionNote: "Later contract and token work also evolved with another team member.",
    testing: "Testing, debugging and iOS build configuration were part of the product work.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.tuvotodecide&hl=es_BO" },
    ],
  },
  {
    slug: "wira-wallet",
    number: "02",
    title: "Wira Wallet",
    shortTitle: "Self-Sovereign Identity & Smart Accounts",
    category: "Flagship · Web3",
    summary:
      "A mobile Web3 wallet combining self-sovereign identity, smart accounts and non-custodial recovery.",
    cardStack: ["React Native", "NestJS", "Account Abstraction", "Polygon ID", "Solidity", "GraphQL"],
    featuredLabels: ["Identity", "ZK", "Smart Accounts", "Account Abstraction"],
    visuals: [
      { src: "/projects/wira/screen-wallet-home.jpg", alt: "Wira Wallet account home with USDT balance and frequent payments" },
      { src: "/projects/wira/screen-recovery.jpg", alt: "Wira Wallet profile with QR backup and guardian recovery options" },
      { src: "/projects/wira/screen-payment-action.jpg", alt: "Wira Wallet payment and collection action selector" },
    ],
    visualAlignment: "left",
    roleLabel: "My role & ownership",
    role: [
      "Initial Account Abstraction and smart-account architecture.",
      "Guardian recovery and early smart-contract versions in Solidity.",
      "NestJS and GraphQL integration, decentralized identity infrastructure, and mobile work.",
      "PIN/onboarding, Keystore / Keychain concepts, Gemini OCR and Polygon ID / ZK work.",
    ],
    whatIBuilt: [
      "Non-custodial recovery flows based on guardians.",
      "Decentralized identity infrastructure with Ceramic and Lit Protocol.",
      "AI-assisted onboarding and React Native application work.",
      "Product integration around smart accounts, key material handling and identity.",
    ],
    engineeringStories: [
      {
        title: "Non-custodial recovery",
        description: "Worked on guardian-based recovery concepts alongside secure device storage and key-management flows.",
      },
      {
        title: "Decentralized identity",
        description: "Integrated identity infrastructure, Ceramic, Lit Protocol and Polygon ID / ZK concepts into the product direction.",
      },
      {
        title: "Onboarding on mobile",
        description: "Combined PIN onboarding, Gemini OCR and React Native work for a mobile-first identity experience.",
      },
    ],
    stack: [
      "React Native", "NestJS", "GraphQL", "Solidity", "Smart Contracts", "Account Abstraction", "Smart Accounts", "Polygon ID / ZK", "Ceramic", "Lit Protocol", "Keystore / Keychain", "Gemini OCR",
    ],
    attributionNote: "A teammate later improved and deployed additional contract functionality and some app-contract flows.",
    links: [
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.wirawallet&hl=en" },
    ],
  },
  {
    slug: "potosi-web3-investment",
    number: "03",
    title: "Potosí",
    shortTitle: "Web3 Mining Investment & Tokenization Platform",
    category: "Web3 product engineering",
    summary:
      "An investment and tokenization platform for mining-linked assets, with USDT flows, ERC-20 project tokens and governance workflows.",
    cardStack: ["Next.js", "MetaMask", "ethers", "Cypress", "Solidity"],
    roleLabel: "My role & ownership",
    role: [
      "Complete frontend implementation, including Admin and Superadmin interfaces.",
      "Campaign, project, investment, wallet/profile, DAO and withdrawal-request user interfaces.",
      "REST integration, MetaMask connection and direct frontend-to-contract interactions through ethers.",
      "Cypress E2E tests, frontend/integration debugging and partial Solidity contribution.",
    ],
    whatIBuilt: [
      "Campaign configuration, publication, role and investment-management workflows.",
      "Approve-USDT and contract transaction flows from the user interface.",
      "Withdrawal and governance interfaces with validations and state handling.",
      "End-to-end coverage for campaigns, withdrawals, authentication, forms and integration flows.",
    ],
    engineeringStories: [
      {
        title: "Admin workflows",
        description: "Built the operational UI for campaign configuration, state transitions, publication, roles and investment management.",
      },
      {
        title: "Transaction lifecycle",
        description: "Connected MetaMask, approved USDT, called contracts, awaited receipts and updated UI and backend state.",
      },
      {
        title: "Governance and quality",
        description: "Implemented milestone/release request and voting interfaces, backed by Cypress coverage of product flows.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "MUI", "Tailwind", "Redux Toolkit / React Query", "MetaMask", "ethers", "Cypress", "Solidity"],
    architecture: ["Next.js Admin / Client", "REST / JWT", "Go backend · Gorilla Mux / GORM", "PostgreSQL", "MetaMask / ethers", "Solidity contracts"],
    architectureNote: "These backend technologies describe the system architecture, not my backend ownership.",
    testing: "Cypress E2E testing covered campaigns, withdrawals, authentication, forms and integration flows.",
  },
  {
    slug: "ecommerce-platform",
    number: "04",
    title: "Multi-platform E-commerce",
    shortTitle: "Administration, Customer & Seller Flows",
    category: "Full-Stack product",
    summary:
      "A multi-platform e-commerce product covering administration, customer and seller experiences, including hybrid mobile authentication.",
    cardStack: ["Next.js", "React", "TypeScript", "Node.js", "Cordova", "Google Sign-In"],
    roleLabel: "Confirmed product scope",
    role: [
      "Next.js, React, TypeScript and Node.js product work.",
      "Administration, customer and seller flows.",
      "Products, subcategories, seller verification, shipping, promotions, quotations and orders.",
      "Cordova and Google Sign-In integration.",
    ],
    whatIBuilt: [
      "A conventional full-stack commerce workflow across its different user contexts.",
      "A hybrid application authentication handoff for Google Sign-In.",
    ],
    engineeringStories: [
      {
        title: "Authentication beyond the WebView",
        description: "Handled Google authentication outside the Cordova WebView and passed the resulting session back to the hybrid app.",
      },
      {
        title: "Multi-sided product flows",
        description: "Worked across administration, customer and seller concerns for catalogue, verification, shipping, promotions and orders.",
      },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Cordova", "Google Sign-In"],
  },
];

export const experience = {
  company: "Software Blockchain SRL",
  role: "Full-Stack Developer",
  period: "Jul 2024 — Aug 2026 · Full-time",
  summary: "Built and maintained web, mobile, backend and Web3 product flows across digital identity, blockchain voting, smart accounts, Solidity integrations, tokenization and traceability initiatives. Worked with React/Next.js, React Native, Node/NestJS, Polygon ID/ZK, Account Abstraction, smart contracts, testing and production debugging.",
  homeSummary: "Built and maintained web, mobile, backend and Web3 product flows across digital identity, smart accounts and testing.",
  support: "Also supported and coordinated two developers in training for approximately three months.",
};

export const technicalFocus = [
  { title: "Product Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Redux", "RTK Query", "Zustand"] },
  { title: "Mobile", items: ["React Native", "Expo", "Bare / native workflows", "Native iOS/Android integration"] },
  { title: "Backend & APIs", items: ["Node.js", "NestJS", "REST APIs", "GraphQL"] },
  { title: "Data", items: ["MongoDB", "Mongoose", "PostgreSQL", "MySQL"] },
  { title: "Web3", items: ["Solidity", "Smart Contracts", "Account Abstraction", "Smart Accounts", "UserOperations", "Paymasters", "MetaMask", "ethers", "Wallet integrations", "Polygon ID", "Digital Identity", "ZK proofs / integrations", "IPFS / Pinata", "Ceramic", "Lit Protocol", "NFT / token integrations", "Blockchain transaction workflows"] },
  { title: "Reliability & Quality", items: ["Jest", "Vitest", "Cypress", "Maestro", "Integration testing", "End-to-end debugging", "CI/CD", "GitHub Actions", "Docker"] },
  { title: "Data & AI", items: ["Python", "pandas", "Data analysis", "AI/ML experimentation", "AI integrations", "Gemini OCR / structured extraction"] },
];

export const additionalWork = [
  {
    kind: "Technical deep dive",
    title: "Polygon ID / ZK on React Native / Expo",
    description: "ZK proof generation and JavaScript SDK adaptation for React Native / Expo, including runtime constraints and contract interaction where applicable.",
    stack: ["Polygon ID", "ZK", "React Native", "Expo"],
  },
  {
    kind: "Prototype work",
    title: "RWA Tokenization & Traceability Prototypes",
    description: "Research, Figma and frontend/backend prototype flows for tokenization and traceability across coffee, agriculture, livestock and mining.",
    stack: ["Tokenization", "Traceability", "Figma", "Research"],
  },
  {
    kind: "Academic work",
    title: "Data & AI / Master’s Work",
    description: "Master’s projects involving Python, pandas, data analysis and AI/ML libraries.",
    stack: ["Python", "pandas", "Data analysis", "AI/ML libraries"],
  },
];

export const technicalEdge = [
  {
    number: "01",
    title: "Zero-Knowledge Identity",
    signal: "Polygon ID · ZK Proofs · React Native / Expo",
    description: "Adapted and integrated Polygon ID and ZK tooling for React Native / Expo, including proof-generation flows and runtime compatibility work.",
  },
  {
    number: "02",
    title: "Account Abstraction",
    signal: "Smart Accounts · UserOperations · Solidity",
    description: "Worked across smart accounts, guardian recovery, asynchronous blockchain flows and direct application-to-contract integrations.",
  },
  {
    number: "03",
    title: "End-to-End Product Engineering",
    signal: "Web · Mobile · Backend",
    description: "Builds product flows across frontend, React Native, Node/NestJS APIs, external integrations, testing and production debugging.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
