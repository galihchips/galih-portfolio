export type Project = {
  slug: string;
  name: string;
  kind: string;
  subtitle: string;
  description: string;
  role: string;
  stack: string[];
  accent: "teal" | "coral" | "navy";
  status: string;
  highlights: string[];
  challenge: string[];
  contribution: string[];
  decisions: string[];
  outcome: string;
  demoUrl?: string;
  screenshots?: { src: string; alt: string }[];
};

export const projects: Project[] = [
  {
    slug: "pwa-payment",
    name: "PWA Payment",
    kind: "Customer payment experience",
    subtitle: "A clear path from choosing a method to understanding payment status.",
    description: "A customer-facing payment experience for IFG Life, supporting multiple payment methods and clear transaction guidance.",
    role: "Sole frontend engineer on the payment team",
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "NextAuth"],
    accent: "teal",
    status: "Production",
    highlights: [
      "Payment method selection and instructions",
      "QRIS, virtual accounts, e-wallets, direct debit and cards",
      "Transaction status, expiration, error and recovery states",
      "Migration from the original PWA to Next.js App Router",
    ],
    challenge: [
      "Customers needed clear guidance for different payment methods, each with its own steps and timing.",
      "The interface had to explain pending, successful and failed transactions without leaving people unsure what to do next.",
    ],
    contribution: [
      "Built payment method selection, payment instructions and transaction status screens using Next.js and TypeScript.",
      "Implemented customer-facing flows for QRIS, virtual accounts, e-wallets, direct debit and cards.",
      "Led the frontend migration from the original PWA to Next.js App Router, reorganizing modules, shared components and hooks.",
      "Worked on session handling, 3D Secure steps and clear error and recovery behavior with backend, QA and product partners.",
    ],
    decisions: [
      "Made transaction state visible and explained what the customer could do at each step.",
      "Kept payment method differences inside a consistent customer journey.",
      "Moved shared behavior into reusable modules to make future changes easier to maintain.",
    ],
    outcome: "The current PWA Payment is live in production. The UAT link is provided only to preview the flow; demo transactions may remain in a waiting state.",
    demoUrl: "https://ifgpay-uat.life.id/trx?id=vXTv0LDTgn&dl=b949",
  },
  {
    slug: "ifgpay-hub",
    name: "IFGPay Hub",
    kind: "Payment operations platform",
    subtitle: "A shared operations interface for monitoring payments and disbursements.",
    description: "An internal operations portal that brings payment transaction reporting and disbursement workflows into one place for financial business teams.",
    role: "Frontend engineer; built the portal frontend and integrated REST APIs",
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "RTK Query", "Keycloak"],
    accent: "coral",
    status: "Internal financial operations portal",
    highlights: [
      "Company-aware workflows and role-based menu access",
      "Transaction search, status monitoring and reports",
      "Disbursement operations and SKDR reporting interfaces",
      "Keycloak-based sign-in flows and REST API integration",
    ],
    challenge: [
      "Payment teams needed a shared place to investigate transactions and manage operational workflows across business entities.",
      "The portal needed to reflect company-specific access, menus and filters while keeping familiar workflows for operations teams.",
    ],
    contribution: [
      "Built the frontend structure, shared components and API-driven workflows for the operations portal.",
      "Implemented company-aware interfaces, role-based menu visibility and transaction filters.",
      "Developed transaction monitoring, detail views, reports, downloads and disbursement workflows.",
      "Integrated REST APIs with Redux Toolkit and RTK Query, including caching and cache invalidation patterns.",
    ],
    decisions: [
      "Used company and role context to show the appropriate workflows after sign-in.",
      "Kept filters and report views consistent so operations users could move between payment and disbursement tasks.",
      "Used reusable API hooks to keep data fetching behavior predictable across screens.",
    ],
    outcome: "The portal gives internal teams a consolidated frontend for payment operations, transaction reports and disbursement workflows. Screenshots below use sanitized values.",
    screenshots: [
      { src: "/portfolio/01-IFGPay-Hub-Payment-Transactions.jpg", alt: "Sanitized IFGPay Hub payment transaction screen" },
      { src: "/portfolio/02-IFGPay-Hub-Transaction-Detail.jpg", alt: "Sanitized IFGPay Hub transaction detail screen" },
      { src: "/portfolio/03-IFGPay-Hub-Disbursement-Header-Report.jpg", alt: "Sanitized IFGPay Hub disbursement report screen" },
    ],
  },
  {
    slug: "payok",
    name: "PayOK",
    kind: "Personal finance mobile app",
    subtitle: "A React Native personal finance app taken from initial development to Android release.",
    description: "A personal finance management mobile app built for Android users in Indonesia.",
    role: "React Native developer from initial development through Android release",
    stack: ["React Native", "TypeScript", "REST APIs", "Google Play release"],
    accent: "navy",
    status: "Historical project · app listing no longer available",
    highlights: [
      "Mobile app development from the initial build",
      "Personal finance management experience",
      "Android release through the company developer account",
    ],
    challenge: [
      "The product needed a customer-facing mobile experience for personal finance management.",
      "The app needed to move from development into a store-ready Android release.",
    ],
    contribution: [
      "Contributed to the app from initial development using React Native.",
      "Worked through the Android build and release process with the company’s Google Play developer account.",
      "Prepared the store listing and production submission for Android users.",
    ],
    decisions: [
      "Focused on practical, customer-facing personal finance workflows.",
      "Prepared the Android release artifacts and store information for publication.",
    ],
    outcome: "The Android app was released to Google Play. The product is no longer listed, so this case study documents the release experience rather than linking to a live store page.",
  },
];
