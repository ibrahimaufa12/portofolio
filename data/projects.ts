
import type { Locale } from "@/lib/i18n";
import { projectTranslations } from "./projects.id";

export const categories = [
  "Business Website",
  "Landing Page",
  "E-Commerce",
  "Corporate Website",
  "Portfolio Website",
  "Custom Web Application",
] as const;

export type ProjectCategory = (typeof categories)[number];

export type ProjectVisual =
  | "business"
  | "landing"
  | "commerce"
  | "corporate"
  | "portfolio"
  | "application";

export type Project = {
  slug: string;
  title: string;
  category: string;

  isSample: boolean;

  demoBrand: string | null;
  summary: string;
  description: string;
  technologies: string[];
  duration: string;
  projectType: string;
  industry: string;
  year: string;
  role: string;
  liveUrl: string | null;
  cover: string;
  visual: ProjectVisual;
  overview: string;
  problem: string;
  goals: string[];
  strategy: string;
  designDirection: string;
  development: string;
  solution: string;
  deliverables: string[];
  results: string | null;
  desktopImage: string | null;
  mobileImage: string | null;
};

/** Text fields translated for each locale; structural fields stay in `projects`. */
export type ProjectTranslation = Pick<
  Project,
  | "title"
  | "category"
  | "summary"
  | "description"
  | "duration"
  | "projectType"
  | "industry"
  | "role"
  | "overview"
  | "problem"
  | "goals"
  | "strategy"
  | "designDirection"
  | "development"
  | "solution"
  | "deliverables"
  | "results"
>;

export const projects: Project[] = [
  {
    slug: "business-website",
    title: "Business Website",
    category: "Business Website",
    isSample: false,
    demoBrand: null,
    summary:
      "A clear, credible website for a strategy consultancy — what the firm does, how it works, and a direct way to start a conversation.",
    description:
      "A four-page business website for a fictional advisory firm, built around one decision: booking a first consultation.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    duration: "5 weeks",
    projectType: "Business website",
    industry: "Consulting & advisory",
    year: "2026",
    role: "Strategy, design & development",
    liveUrl: "https://singular-caramel-d48b70.netlify.app/",
    cover: "/images/projects/business.jpg",
    visual: "business",
    overview:
      "Marlow & Co. is a fictional strategy consultancy used as the demo brand for this sample project. The firm advises founders and leadership teams, and its website had to do one job well: help a visitor decide that a conversation is worth having. The build covers the home page, a services overview, the firm’s approach, and a contact page.",
    problem:
      "The previous site spoke in broad promises. A visitor could not tell which problems the firm solved, who would actually do the work, or what would happen after an enquiry. Every page ended with the same generic “Get in touch” button and no expectation of what came next.",
    goals: [
      "Explain the offer in the first screen, in plain language.",
      "Give each core service a clear description and outcome.",
      "Make the enquiry path obvious on a phone.",
      "Set expectations for what happens after someone gets in touch.",
    ],
    strategy:
      "Before any layout work, we mapped the decision a founder makes when choosing an advisor: “Do they understand my problem?”, “Have they done this before?”, “What would working with them be like?” The sitemap follows that order — Services, Approach, About — and keeps every page one click from the contact form. Two pages from the first draft were cut because they repeated what the home page already said.",
    designDirection:
      "The direction is editorial and restrained: large, confident sans-serif headlines, a serif italic used sparingly for emphasis, and a single blue accent reserved for calls to action. One real workspace photograph anchors the hero. Generous spacing and hairline rules carry the structure, so the page feels considered without becoming decorative.",
    development:
      "Built with Next.js App Router, TypeScript, and Tailwind CSS, with content kept in typed data files so wording changes never touch layout code. The contact form validates on both client and server and posts to a real endpoint. Metadata, Open Graph images, a sitemap, and structured data were treated as part of the build, not an afterthought. Motion is limited to entrance reveals and a short hero sequence.",
    solution:
      "The final site is four pages — Home, Services, Approach, and Contact — with a shared enquiry form, a clear availability statement, and response-time expectations on every call to action. Motion is quiet, and the whole site works with a keyboard and screen readers.",
    deliverables: [
      "Four-page marketing site",
      "Reusable section components",
      "Server-validated contact form",
      "Per-page metadata, Open Graph, sitemap",
      "Handover notes and walkthrough",
    ],
    results: null,
    desktopImage: "/images/projects/business.jpg",
    mobileImage: "/images/projects/business-mobile.jpg",
  },
  {
    slug: "product-landing",
    title: "Product Landing Page",
    category: "Landing Page",
    isSample: false,
    demoBrand: null,
    summary:
      "A single-page launch site for a personal finance app: one promise, one action, and a waitlist that feels safe to join.",
    description:
      "A focused landing page for a fictional finance app, designed to turn a first-time visitor into an early-access signup.",
    technologies: ["Next.js", "React", "Tailwind CSS", "Motion"],
    duration: "3 weeks",
    projectType: "Landing page",
    industry: "Personal finance app",
    year: "2026",
    role: "Design & development",
    liveUrl: "https://jocular-llama-aa40e0.netlify.app/",
    cover: "/images/projects/landing.jpg",
    visual: "landing",
    overview:
      "Pockit is a fictional personal-finance app used as the demo brand for this sample landing page. The goal was a single page that introduces the product, shows what it looks like, and collects early-access signups — without a navigation menu to wander off into.",
    problem:
      "The first draft tried to say everything: budgeting, goals, security, the roadmap, and the team. Features ran for several screens before a visitor could tell what Pockit actually was, and the signup form was buried below the fold.",
    goals: [
      "State the promise in one line a stranger could repeat.",
      "Show the product with clear, honest interface previews.",
      "Make the waitlist form the single primary action.",
      "Keep the page fast and readable without the animation.",
    ],
    strategy:
      "We cut the page to the sequence of a decision: understand, believe, join. The hero carries the promise and the form; the product panel answers “what does it look like?”; three short proof points replace a long feature list. Every secondary link was removed, and the form appears twice — once at the top and once at the end.",
    designDirection:
      "Warm paper, ink-black type, and a soft mint canvas behind the product so the app screens stand out. A rounded, friendly sans-serif headlines the page while a serif italic adds warmth to the key phrase. Two overlapping phone mockups and a small set of floating UI details do the explaining.",
    development:
      "Built as a statically rendered Next.js page with React and Tailwind CSS. The waitlist form validates an email address on the client and confirms in place. Animations run on Motion and respect reduced-motion preferences. The page was tested against Core Web Vitals targets on a mid-range phone viewport, and images are sized and lazy-loaded below the fold.",
    solution:
      "One page, five sections, one action: understand the promise, see the product, join the waitlist. The page loads without a framework-heavy hero animation, reads as a plain document if JavaScript is unavailable, and keeps the signup form visible at every breakpoint.",
    deliverables: [
      "Single-page marketing site",
      "Two phone interface mockups",
      "Waitlist form with validation",
      "Open Graph card and metadata",
      "Performance pass on images and fonts",
    ],
    results: null,
    desktopImage: "/images/projects/landing.jpg",
    mobileImage: "/images/projects/landing-mobile.jpg",
  },
  {
    slug: "online-store",
    title: "Online Store",
    category: "E-Commerce",
    isSample: false,
    demoBrand: null,
    summary:
      "A calm storefront for a small-batch ceramics studio — a catalogue that is easy to browse and a checkout that stays out of the way.",
    description:
      "An e-commerce concept for a fictional homeware studio, covering the shop front, product pages, cart, and checkout hand-off.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    duration: "7 weeks",
    projectType: "E-commerce",
    industry: "Homeware & ceramics",
    year: "2026",
    role: "Design & development",
    liveUrl: "https://thunderous-syrniki-41fc49.netlify.app/",
    cover: "/images/projects/commerce.jpg",
    visual: "commerce",
    overview:
      "Tanah & Clay is a fictional stoneware studio used as the demo brand for this sample store. The store needs to present a small, rotating collection of handmade objects with the same care they were made with — while still letting a shopper find a price, check dimensions, and pay without friction.",
    problem:
      "The studio’s earlier shop was a template whose product pages stopped at a photo and a title. Shoppers kept asking about sizes, glazes, and care in direct messages, and the checkout looked like a different website from the one they had been browsing.",
    goals: [
      "Make collections scannable without a guided tour.",
      "Answer practical questions on the product page.",
      "Keep the path to checkout short and visibly trustworthy.",
      "Make the shop feel like part of the studio’s brand.",
    ],
    strategy:
      "The first decision was editorial: a smaller catalogue shown well beats a large one with unfinished pages. Products are organised into three collections with a shared card pattern. Each product page leads with photography, then the materials, dimensions, and care details shoppers were already asking for by message.",
    designDirection:
      "Serif display type, warm paper, and photography that lets the ceramics carry the colour. The interface stays quiet: price and an add-to-cart action remain easy to find after a scroll, and the mint accent appears only where a decision is being confirmed.",
    development:
      "The storefront is built with Next.js and TypeScript, with a typed product catalogue as the single source of truth. Cart state is managed client-side and handed to the checkout provider named in the scope. Product imagery is served in responsive sizes, and the product template pre-renders for each item. Server-side route handlers keep the total calculation out of the browser’s hands.",
    solution:
      "A complete shopping path: home, collections, product pages, a slide-out cart, and a hand-off to a hosted checkout. Product content is editable in one data file, and a short handover guide shows the studio how to add a new piece.",
    deliverables: [
      "Storefront, collections, and product pages",
      "Slide-out cart with quantity controls",
      "Hosted checkout hand-off",
      "Responsive product imagery",
      "Content and handover guide",
    ],
    results: null,
    desktopImage: "/images/projects/commerce.jpg",
    mobileImage: "/images/projects/commerce-mobile.jpg",
  },
  {
    slug: "company-profile",
    title: "Company Profile",
    category: "Corporate Website",
    isSample: false,
    demoBrand: null,
    summary:
      "A corporate site for an architecture and engineering practice — one voice across projects, expertise, careers, and the studio.",
    description:
      "A multi-audience corporate website for a fictional architecture practice, built on reusable templates and a clear page hierarchy.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React"],
    duration: "6 weeks",
    projectType: "Corporate website",
    industry: "Architecture & engineering",
    year: "2026",
    role: "Design & development",
    liveUrl: null,
    cover: "/images/projects/corporate.jpg",
    visual: "corporate",
    overview:
      "Aksara is a fictional architecture and engineering practice used as the demo brand for this sample project. Its site serves three readers at once: a prospective client, a partner or supplier, and someone considering a career. The build covers the home page, projects, expertise, studio, and careers.",
    problem:
      "Years of additions had left every department with its own page and no shared idea of what the company was. Projects were listed without context, expertise pages read like a capabilities brochure, and the careers section was last updated in a different brand.",
    goals: [
      "Give first-time visitors a clear sense of the practice in one screen.",
      "Create separate paths for clients, partners, and candidates.",
      "Present projects with context — brief, approach, outcome.",
      "Use templates so new pages do not need new layouts.",
    ],
    strategy:
      "The sitemap was edited in a shared document before any design file was opened. We grouped everything under four paths — Projects, Expertise, Studio, Careers — and wrote the navigation around them. Corporate sites usually fail in the outline rather than the colour, so this step took longer than the visual design.",
    designDirection:
      "An editorial grid with wide photography, a single bold sans-serif, and a soft mint block that marks featured content. Hairline rules and numbered disciplines give the long pages a rhythm, and the blue accent appears only on links and active states.",
    development:
      "Next.js and TypeScript with a template per page type: project index, project detail, expertise detail, and editorial pages share components, so a new service page is content rather than layout work. Metadata and headings are generated from the same data. Image sizes and font loading were tuned to keep the long, photo-led pages fast.",
    solution:
      "Five template families, a shared project data file, and a navigation that gives each audience a clear route. The practice can add a new project by editing one entry. No claims about headcount, revenue, or client logos appear anywhere they cannot be supported.",
    deliverables: [
      "Home and four core section indexes",
      "Project and expertise detail templates",
      "Careers listing and detail pages",
      "Shared navigation and footer system",
      "Content editing guide",
    ],
    results: null,
    desktopImage: "/images/projects/corporate.jpg",
    mobileImage: "/images/projects/corporate-mobile.jpg",
  },
  {
    slug: "studio-portfolio",
    title: "Portfolio Website",
    category: "Portfolio Website",
    isSample: false,
    demoBrand: null,
    summary:
      "An editorial portfolio for a photographer and art director — a few projects, shown at their full scale and explained properly.",
    description:
      "A personal portfolio concept for a fictional photographer, built around an asymmetric collage grid and long-form project stories.",
    technologies: ["Next.js", "React", "GSAP", "Tailwind CSS"],
    duration: "4 weeks",
    projectType: "Portfolio website",
    industry: "Photography & art direction",
    year: "2026",
    role: "Design & development",
    liveUrl: "https://ephemeral-paletas-ad5082.netlify.app/",
    cover: "/images/projects/portfolio.jpg",
    visual: "portfolio",
    overview:
      "Mira Sutedja is a fictional art director and photographer used as the demo brand for this sample portfolio. The site presents a small set of selected projects across editorial, hospitality, and brand campaigns, each with a story behind the images.",
    problem:
      "The original portfolio displayed every image in an identical grid. Strong work looked interchangeable, project context was missing, and there was no clear next step for a potential commissioning editor or brand.",
    goals: [
      "Lead with the work rather than a slogan.",
      "Let each project be read at two depths — at a glance, and as a case study.",
      "Make the path to a commission enquiry obvious.",
      "Keep motion quiet enough that the photographs stay in front.",
    ],
    strategy:
      "We chose fewer projects and wrote the case study outline before designing the grid: the brief, the approach, and a short reflection, each paired with three or four images. The home page became a collage that deliberately varies image scale and position, so no two project entries feel the same.",
    designDirection:
      "A warm off-white canvas, Instrument Serif display type sized large enough to be part of the composition, and asymmetric crops that break the grid without losing it. A rotated blue seal and an asterisk add personality; everything else is restrained.",
    development:
      "Next.js with React, Tailwind CSS, and GSAP for scroll-linked reveals. Images use responsive sizes and are lazily loaded below the fold. Case studies are generated from a typed project file, and each image has a caption and alt text. A subtle grain texture sits behind the content without affecting legibility.",
    solution:
      "A collage-led home page, a filterable project index, and selected project stories. The site is entirely content-driven: adding a project means adding one entry and a folder of images.",
    deliverables: [
      "Collage home page",
      "Selected-work index",
      "Project story template with image captions",
      "Scroll reveal and page transition system",
      "Image optimisation setup",
    ],
    results: null,
    desktopImage: "/images/projects/portfolio.jpg",
    mobileImage: "/images/projects/portfolio-mobile.jpg",
  },
  {
    slug: "client-portal",
    title: "Client Portal",
    category: "Custom Web Application",
    isSample: false,
    demoBrand: null,
    summary:
      "A signed-in workspace for a creative studio — projects, tasks, files, and invoices on one calm dashboard.",
    description:
      "A custom web application concept for a fictional studio, replacing scattered spreadsheets and inboxes with one shared client workspace.",
    technologies: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS"],
    duration: "8 weeks",
    projectType: "Custom web application",
    industry: "Creative studio operations",
    year: "2026",
    role: "Product design & development",
    liveUrl: "https://subtle-blancmange-0d1c2a.netlify.app/",
    cover: "/images/projects/application.jpg",
    visual: "application",
    overview:
      "Atlas is a fictional client workspace used as the demo brand for this sample application. It gives a studio manager and their clients one place to see project status, review work, track hours, and keep invoices together.",
    problem:
      "The studio ran every engagement across spreadsheets, email threads, and a file-sharing folder. Status updates were written three times, clients asked for progress by message, and nobody could say on a given Monday which projects were waiting for review.",
    goals: [
      "Bring each project’s status, files, and feedback into one place.",
      "Make states people can trust — draft, in review, approved, done.",
      "Design an interface that still makes sense in week two, not only in the demo.",
      "Limit access to the people who should have it.",
    ],
    strategy:
      "We mapped the weekly rhythm with the person who actually does the job — the studio manager — before designing a single screen. The dashboard answers three questions on arrival: what is active, what is waiting on me, and what is coming up. Features that did not sit on that path were noted and left for later.",
    designDirection:
      "A working interface rather than a campaign page: dense where the work is dense, calm everywhere else. A light grey canvas, white cards, and a clear type hierarchy keep long lists readable. Mint marks healthy states, blue marks items that need attention.",
    development:
      "Next.js App Router with TypeScript and a typed data layer. Authentication and per-workspace access checks run on the server; forms explain exactly what failed. The dashboard, project table, and activity views share a small set of primitives, and the empty and error states were designed before launch — not after.",
    solution:
      "A dashboard with active projects, review queue, tracked hours, and recent invoices; project pages with milestones, files, and comments; and a role-based view for studio staff and clients. Sample data ships with the template so the interface can be explored before connecting a database.",
    deliverables: [
      "Authenticated dashboard and project views",
      "Role-based access for staff and clients",
      "Project status, milestones, and review flow",
      "Invoice and hour summaries",
      "Component library and handover docs",
    ],
    results: null,
    desktopImage: "/images/projects/application.jpg",
    mobileImage: "/images/projects/application-mobile.jpg",
  },
];

/** Projects with text translated for the requested locale. */
export function getProjects(locale: Locale): Project[] {
  if (locale === "en") return projects;
  return projects.map((project) => {
    const translation = projectTranslations[project.slug];
    return translation ? { ...project, ...translation } : project;
  });
}

export function getCategories(locale: Locale): string[] {
  return Array.from(new Set(getProjects(locale).map((project) => project.category)));
}

export function getProject(locale: Locale, slug: string) {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getAdjacentProjects(locale: Locale, slug: string) {
  const list = getProjects(locale);
  const index = list.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}


export function hasResults(project: Project): project is Project & { results: string } {
  return typeof project.results === "string" && project.results.trim().length > 0;
}


export function isLive(project: Project): project is Project & { liveUrl: string } {
  if (!project.liveUrl) return false;
  return project.liveUrl.startsWith("https://") || project.liveUrl.startsWith("http://");
}
