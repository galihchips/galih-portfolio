export type PortfolioProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  roleContext: string;
  technologies: string[];
  highlights: string[];
  evidence: { label: string; aspectRatio: string }[];
  caseStudy?: { intro: string; context: string[]; contribution: string[]; collaboration?: string[]; outcome?: string };
};

export const site = {
  name: "Galih Wibisono",
  headline: "Senior Frontend Engineer | Enterprise Payments | React, Next.js & TypeScript",
  experience: "7+ years building web and mobile applications in fintech and insurance",
  location: "Jakarta, Indonesia",
  email: "galihwibisono34003@gmail.com",
  phone: "+62 895-4040-82000",
  phoneHref: "+6289540482000",
  resumePage: "/resume",
  resumePdf: "/files/Galih-Wibisono-Senior-Frontend-Engineer.pdf",
};

export const career = [
  { dates: "Jan 2024 – Present", company: "PT IFG Life Insurance — Payment Team", title: "Software Developer", description: "Sole frontend engineer for customer payment journeys and IFGPay Hub payment operations.", projectSlugs: ["ifgpay-hub", "pwa-payment"] },
  { dates: "Oct 2022 – Dec 2023", company: "PT IFG Life Insurance — Customer Apps Team", title: "Software Developer", description: "Built web and mobile experiences for events, policies, claims, and benefits.", projectSlugs: ["ifg-life-events", "life-by-ifg"] },
  { dates: "Jan 2019 – Oct 2022", company: "PT Sumber Aneka Inovasi", title: "Frontend Developer", description: "Developed personal finance and social commerce products across React and React Native.", projectSlugs: ["payok", "selleri"] },
];

export const education = {
  degree: "Bachelor’s Degree in Computer Science",
  institution: "Universitas Pembangunan Jaya",
  dates: "2020–2025",
};

export const skillGroups = [
  { title: "Frontend", skills: "React, Next.js App Router, TypeScript, JavaScript, React Native, Tailwind CSS, HTML, CSS" },
  { title: "Architecture & data", skills: "Redux Toolkit, RTK Query, REST APIs, SSR/CSR, caching, custom hooks, reusable components" },
  { title: "Identity & security", skills: "Keycloak, NextAuth.js, OIDC, SSO, JWT, LDAP, RBAC, 3D Secure" },
  { title: "Testing & delivery", skills: "Vitest, Jest, React Testing Library, integration testing, Git, CI/CD, Docker, Kubernetes YAML, Datadog RUM, Agile/Scrum" },
  { title: "Additional", skills: "Node.js, Express.js" },
];

export const projects: PortfolioProject[] = [
  { slug: "ifgpay-hub", name: "IFGPay Hub", category: "Payment operations", summary: "Payment operations frontend built from scratch for transaction monitoring, disbursement, reconciliation, and reporting.", roleContext: "PT IFG Life Insurance — Payment Team · Software Developer", technologies: ["Next.js", "React", "TypeScript", "Redux Toolkit", "RTK Query", "Keycloak"], highlights: ["Company-scoped workflows for five business entities", "Role-based access", "Transaction monitoring, disbursement, reconciliation, and reporting"], evidence: [{ label: "Desktop project screenshot", aspectRatio: "16 / 9" }, { label: "Mobile project screenshot", aspectRatio: "9 / 16" }], caseStudy: { intro: "A payment operations frontend built from scratch with Next.js, React, and TypeScript.", context: ["Built multi-tenant operations for five business entities: one in production and four in UAT at the time represented in the CV.", "Supported payment provider configuration, transaction monitoring, disbursement, reconciliation, and reporting."], contribution: ["Created a modular frontend structure, reusable components, and shared data layer.", "Implemented company-scoped workflows and role-based access.", "Integrated Keycloak, OIDC, and LDAP with transaction monitoring, disbursement, reconciliation, reporting, and RTK Query caching."], collaboration: ["Worked with backend, QA, and product partners.", "Contributed to automated testing, security improvements, and CI/CD quality checks."], outcome: "The platform went live for IFG Life, giving its operations team one place to monitor transactions, manage disbursements, and access reconciliation reports. Four additional entities reached user acceptance testing." } },
  { slug: "pwa-payment", name: "PWA Payment", category: "Customer payment", summary: "Customer-facing payment platform modernized from V1 to V2 across multiple payment methods.", roleContext: "PT IFG Life Insurance — Payment Team · Software Developer", technologies: ["Next.js", "React", "TypeScript", "Redux Toolkit", "RTK Query", "NextAuth.js"], highlights: ["QRIS, virtual accounts, e-wallets, direct debit, and cards", "Saved methods, status tracking, error recovery, and 3D Secure", "V1-to-V2 modernization"], evidence: [{ label: "Desktop project screenshot", aspectRatio: "16 / 9" }, { label: "Mobile project screenshot", aspectRatio: "9 / 16" }], caseStudy: { intro: "A customer-facing payment experience modernized from V1 to V2.", context: ["Supported QRIS, virtual accounts, e-wallets, direct debit, and cards.", "Designed for saved methods, status tracking, error recovery, and 3D Secure enrollment and challenges."], contribution: ["Upgraded the application with Next.js, Redux Toolkit, RTK Query, and NextAuth.js.", "Structured modular features, hooks, and reusable components, and standardized Docker builds.", "Implemented JWT sessions, origin validation, and configurable limits."], collaboration: ["Owned work from research and API contract discussions through audits, debt remediation, deployment configuration, and production troubleshooting."], outcome: "V2 went live in production. I implemented the frontend migration from V1 to V2 and worked with backend engineers and QA to ship the release." } },
  { slug: "ifg-life-events", name: "IFG Life Events", category: "Insurance customer app", summary: "Event discovery and registration features for web and mobile, integrated with insurance claim journeys.", roleContext: "PT IFG Life Insurance — Customer Apps Team · Software Developer", technologies: ["React Native", "Next.js"], highlights: ["Event discovery", "Registration features", "Insurance claim journey integration"], evidence: [{ label: "Project screenshot", aspectRatio: "16 / 9" }] },
  { slug: "life-by-ifg", name: "Life by IFG", category: "Insurance self-service", summary: "Web and mobile self-service features for policies, claims, and benefits.", roleContext: "PT IFG Life Insurance — Customer Apps Team · Software Developer", technologies: [], highlights: ["Policy self-service", "Claims features", "Benefits features"], evidence: [{ label: "Project screenshot", aspectRatio: "16 / 9" }] },
  { slug: "payok", name: "PayOK", category: "Personal finance", summary: "Personal finance features for aggregated bank and e-wallet transactions, category budgets, and spending alerts.", roleContext: "PT Sumber Aneka Inovasi · Frontend Developer", technologies: ["React Native"], highlights: ["Aggregated bank and e-wallet transactions", "Category budgets", "Spending alerts"], evidence: [{ label: "Project screenshot", aspectRatio: "9 / 16" }] },
  { slug: "selleri", name: "Selleri", category: "Social commerce", summary: "Social commerce features for listings, order management, commission tracking, and shared UI components.", roleContext: "PT Sumber Aneka Inovasi · Frontend Developer", technologies: ["React", "React Native"], highlights: ["Listings", "Order management", "Commission tracking", "Shared UI components"], evidence: [{ label: "Project screenshot", aspectRatio: "16 / 9" }] },
];

export const selectedProjects = [projects[1], projects[0]];

export const paymentMethods = ["QRIS", "Virtual accounts", "E-wallets", "Direct debit", "Cards"];
