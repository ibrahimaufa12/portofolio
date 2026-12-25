/**
 * Locale-independent site configuration. Translatable site copy (role,
 * description, tagline, availability labels…) lives in `data/i18n`.
 */
export const site = {
  name: "Ibrahim Aufa",
  mark: "IBRAF",
  location: "Indonesia",

  email: "ibrahimaufa.03@gmail.com",

  url: "https://ibraf.com",
  available: true,
  copyrightYear: "2026",

  contentUpdated: "2026-12-21",
  portrait: "/images/portrait.png",
} as const;

export const nav = [
  { href: "/", key: "about" },
  { href: "/case-studies", key: "caseStudies" },
  { href: "/blog", key: "blog" },
  { href: "/work", key: "work" },
  { href: "/services", key: "services" },
  { href: "/contact", key: "contact" },
] as const;

export type NavItem = (typeof nav)[number];

export type Social = {
  label: "Email" | "WhatsApp" | "LinkedIn" | "GitHub" | "Instagram";
  value: string;
  href: string | null;
};

export const socials: Social[] = [
  {
    label: "Email",
    value: "ibrahimaufa.03@gmail.com",
    href: "mailto:ibrahimaufa.03@gmail.com",
  },
  {
    label: "WhatsApp",
    value: "+62 856-103-1675",
    href: "https://wa.me/628561031675",
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/ibrahaufa",
    href: "https://www.linkedin.com/in/ibrahim-aufa-5b5815457/",
  },
  {
    label: "GitHub",
    value: "github.com/ibrahimaufa03",
    href: "https://github.com/ibrahimaufa03",
  },
  {
    label: "Instagram",
    value: "ibrahimaufa._",
    href: "https://www.instagram.com/ibrahimaufa._/",
  },
];
