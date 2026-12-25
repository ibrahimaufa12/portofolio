/**
 * Services & pricing content.
 *
 * Prices, timelines and answers below are editable placeholders. Replace every
 * "Rp X.XXX.XXX" figure before sending this page to a client.
 */
export const packages = [
  {
    id: "starter",
    name: "Starter",
    audience: "For individuals and small businesses",
    priceLabel: "Starting from Rp 700.000",
    summary: "A single, well-structured page for an offer that needs to be understood quickly.",
    cta: "Choose Starter",
    highlighted: false,
    features: [
      "Modern landing page",
      "Responsive design",
      "Basic SEO setup",
      "Contact form",
      "Performance optimization",
      "Basic animations",
    ],
  },
  {
    id: "professional",
    name: "Professional",
    audience: "For growing businesses",
    priceLabel: "Starting from Rp 1.000.000",
    summary: "A multi-page site with a custom interface, written and built as one piece of work.",
    cta: "Choose Professional",
    highlighted: true,
    features: [
      "Multi-page business website",
      "Custom UI/UX implementation",
      "Responsive design",
      "SEO optimization",
      "Advanced animations",
      "Contact form integration",
      "Performance optimization",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    audience: "For businesses that need a more advanced site",
    priceLabel: "Starting from Rp 2.000.000",
    summary: "A fully custom build when the project needs a CMS, integrations, or richer interaction.",
    cta: "Let's Discuss",
    highlighted: false,
    features: [
      "Fully customized website",
      "Advanced UI/UX",
      "Complex animations and interactions",
      "CMS integration when required",
      "Advanced performance optimization",
      "SEO setup",
      "Third-party integrations",
      "Priority support",
    ],
  },
] as const;

export type PackageId = (typeof packages)[number]["id"];

/** Shown beneath the pricing cards. */
export const pricingNote =
  "Every project is quoted after a short discovery conversation. The figures above are starting points and depend on scope, content, and integrations.";

export const comparison: { label: string; cells: [string, string, string] }[] = [
  { label: "Scope", cells: ["Landing page", "Multi-page website", "Custom website"] },
  { label: "Interface", cells: ["Modern layout", "Custom UI/UX", "Advanced UI/UX"] },
  { label: "Responsive design", cells: ["Included", "Included", "Included"] },
  { label: "SEO", cells: ["Basic setup", "Optimization", "Setup"] },
  { label: "Contact form", cells: ["Included", "Integrated", "Integrated"] },
  { label: "Motion", cells: ["Basic", "Advanced", "Complex interactions"] },
  { label: "Performance", cells: ["Optimization", "Optimization", "Advanced optimization"] },
  { label: "CMS", cells: ["—", "—", "When required"] },
  { label: "Third-party integrations", cells: ["—", "—", "Included"] },
  { label: "Priority support", cells: ["—", "—", "Included"] },
];

export const addons = [
  {
    name: "Additional page",
    priceLabel: "Starting from Rp 250.000",
    detail: "Another page designed and built to match the site you already commissioned.",
  },
  {
    name: "Additional section",
    priceLabel: "Starting from Rp 100.000",
    detail: "Another page designed and built to match the site you already commissioned.",
  },
  {
    name: "CMS integration",
    priceLabel: "Starting from Rp 750.000",
    detail: "A content setup so your team can edit pages without changing the code. Scoped only when you need it.",
  },
  {
    name: "Copy support",
    priceLabel: "Starting from Rp 150.000",
    detail: "Help shaping page structure and headlines from material you provide. Not a substitute for a brand strategist.",
  },
  {
    name: "Extra language",
    priceLabel: "Starting from Rp 150.000",
    detail: "A second language on the pages already in scope, using copy you supply or approve.",
  },
  {
    name: "Booking or payment integration",
    priceLabel: "Starting from Rp 750.000",
    detail: "Connecting a third-party tool you already use. The tool’s own fees stay with that provider.",
  },
] as const;

/** Editable placeholder durations — replace with the way you actually schedule work. */
export const timeline = [
  { phase: "Discovery", time: "1 week" },
  { phase: "Scope & structure", time: "1 week" },
  { phase: "Design", time: "1–2 weeks" },
  { phase: "Development", time: "2–4 weeks" },
  { phase: "Review & launch", time: "1 week" },
] as const;


export const timelineNote =
  "A typical schedule for a multi-page website. The final timeline is agreed in writing before work starts.";

export const faqs = [
  {
    question: "How does a project start?",
    answer:
      "With a conversation and a written scope. I do not start design or development until we agree on pages, timeline, and price.",
  },
  {
    question: "Do you provide the words?",
    answer:
      "You can supply the copy. If you want help structuring pages and headlines, add copy support. I will not invent claims about your business.",
  },
  {
    question: "Can my team edit the site after launch?",
    answer:
      "Yes. You receive the repository and a short handover. A CMS is included only when it is written into the scope — it is part of Premium when the project needs it.",
  },
  {
    question: "What do you need from me?",
    answer:
      "A clear offer, access to the domain and any existing brand material, and feedback while the work is in review. Slow feedback is the usual reason a timeline slips.",
  },
  {
    question: "How do payments work?",
    answer:
      "That is agreed in the scope before work starts. Most projects are split into a deposit and milestone payments tied to design approval and launch.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. Most projects are handled remotely with scheduled calls, and I work with clients across time zones from Indonesia. Updates are shared in writing so nothing depends on a meeting.",
  },
] as const;
