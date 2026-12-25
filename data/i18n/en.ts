/**
 * English (default) content dictionary. Every visible string that is not
 * editable project data lives here; `id.ts` must implement the same shape.
 */
export const en = {
  meta: {
    home: {
      title: "Ibrahim Aufa — Freelance Web Developer",
      description:
        "Ibrahim Aufa (IBRAF) is a freelance web developer based in Indonesia, building fast, considered websites and web applications with Next.js, React and TypeScript.",
    },
    caseStudies: {
      title: "Case Studies",
      description:
        "In-depth case studies of websites, landing pages, online stores and web applications: the problem, the strategy, the design direction, the build, and what shipped.",
    },
    work: {
      title: "My Work",
      description:
        "A curated gallery of website concepts and builds across business websites, landing pages, e-commerce, corporate sites, portfolios and custom web applications.",
    },
    services: {
      title: "Services & Pricing",
      description:
        "Web development packages for landing pages, multi-page business websites and custom builds: what is included, how timelines work, add-ons and answers to common questions.",
    },
    contact: {
      title: "Contact",
      description:
        "Start a conversation about your website or web application. Share a few details about the project, timeline and budget, and Ibrahim Aufa will reply within two business days.",
    },
    blog: {
      title: "Blog",
      description:
        "Notes on web design, performance, content structure and the process of building clear, considered websites.",
    },
    caseStudySuffix: "Case Study",
    caseStudyNotFound: "Case study not found",
  },

  common: {
    skipToContent: "Skip to content",
    startProject: "Start a Project",
    backToTop: "Back to top",
    logoAria: "{mark} — {name}, back to home",
  },

  site: {
    role: "Freelance Web Developer",
    description:
      "Ibrahim Aufa (IBRAF) is a freelance web developer based in Indonesia, building fast, considered websites and web applications with Next.js, React and TypeScript.",
    tagline: "Clear websites for businesses with something real to say.",
    availabilityLabel: "Available for new projects",
    responseTime: "Within 2 business days",
    responseTimeInline: "within 2 business days",
    portraitAlt: "Ibrahim working on a laptop at a desk, photographed from behind.",
    heroFocus: "Websites, landing pages & web apps",
    aboutFocus: "Websites & web applications",
    workingStyle: "Remote, written updates",
  },

  nav: {
    items: {
      about: "About",
      caseStudies: "Case Studies",
      blog: "Blog",
      work: "My Work",
      services: "Services",
      contact: "Contact",
    },
    primaryLabel: "Primary",
    mobileLabel: "Mobile",
    siteMenuLabel: "Site menu",
    openMenu: "Open menu",
    close: "Close",
    footerLabel: "Footer",
    explore: "Explore",
    statusLine: "{role} · {location} · Replies {responseTimeInline}",
  },

  theme: {
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    lightMode: "Light mode",
    darkMode: "Dark mode",
  },

  language: {
    name: "English",
    shortLabel: "ID",
    switchTo: "Switch to Bahasa Indonesia",
  },

  preloader: {
    topLine: "{mark} — Portfolio ©{year}",
    eyebrowRole: "Independent web developer",
    tagline:
      "Building clear, considered websites for businesses with something real to say.",
  },

  footer: {
    services: "Services",
    connect: "Connect",
    notLinked: "Not linked",
    rights: "© {year} {name}. All rights reserved.",
    builtWith: "Built with Next.js, Tailwind CSS & Motion.",
  },

  notFound: {
    metaTitle: "Page not found",
    metaDescription: "The page you were looking for does not exist or has moved.",
    eyebrow: "Error 404",
    headingBefore: "This page took a ",
    headingItalic: "wrong turn.",
    text: "The address may have changed, or the page was never here. Pick a destination below — or tell me what you were looking for and I will point you in the right direction.",
    home: "Back to home",
    contact: "Start a Project",
    explore: "Or explore",
    navLabel: "Site pages",
  },

  home: {
    hero: {
      title: {
        line1: "I Build",
        italic1: "Digital",
        line2: "Experiences That",
        line3: "Make Businesses",
        italic2: "Stand Out.",
      },
      intro:
        "I'm Ibrahim — an independent web developer helping businesses turn a clear offer into a website that feels considered, loads quickly, and gives visitors an obvious next step.",
      primaryCta: "Explore My Work",
      secondaryCta: "Let's Talk",
      meta: {
        basedIn: "Based in",
        focus: "Focus",
        currently: "Currently",
        focusValue: "Websites, landing pages & web apps",
      },
    },
    heroVisual: {
      browserLabel: "ibraf — selected work",
      landingAlt: "Preview of the Pockit landing page concept",
      portfolioAlt: "Preview of the Mira Sutedja portfolio concept",
      badge: "Portfolio — Vol. 2026",
    },
    about: {
      label: "About me",
      headingLead: "A developer who cares about the details — ",
      headingItalic: "and the outcome.",
      paragraphs: [
        "I'm Ibrahim Aufa, a freelance web developer based in Indonesia. I work with business owners, studios, and small teams who need a website that explains what they do clearly — and looks like it was made on purpose.",
        "My work sits between design and engineering. I care about type, whitespace, and page structure as much as clean components, fast load times, and metadata that search engines can actually read. The result is a site you are proud to share, and one that still makes sense six months later.",
        "The process stays small and direct: you talk to the person doing the work. No account managers, no hand-offs, and no surprises at the invoice.",
      ],
      facts: [
        { label: "Based in", value: "Indonesia" },
        { label: "Focus", value: "Websites & web applications" },
        { label: "Working style", value: "Remote, written updates" },
        { label: "Response time", value: "Within 2 business days" },
      ],
      link: "See how I work and what a project includes",
    },
    skills: {
      label: "What I do",
      titleLead: "Skills that turn an idea into a",
      titleItalic: "dependable website.",
      intro:
        "Six things I do on every project — from the first component to the last metadata tag. No frameworks for their own sake; just the pieces the job needs.",
      items: [
        {
          index: "01",
          title: "Frontend Development",
          text: "Interfaces built in React and Next.js: semantic structure, careful type, and components a later edit will not unravel.",
        },
        {
          index: "02",
          title: "Backend Development",
          text: "The server pieces a marketing site actually needs — forms, content, and integrations — scoped to the project instead of a stack for its own sake.",
        },
        {
          index: "03",
          title: "UI/UX Implementation",
          text: "Design turned into a working interface: spacing, states, empty views, and the small decisions that make a page feel finished.",
        },
        {
          index: "04",
          title: "Responsive Web Design",
          text: "Layouts composed for the phone first in the places people actually tap, then opened up for larger screens without looking stretched.",
        },
        {
          index: "05",
          title: "Performance Optimization",
          text: "Images, fonts, and motion kept in check so the site stays quick after the decorative ideas have been added.",
        },
        {
          index: "06",
          title: "SEO Fundamentals",
          text: "Titles, headings, metadata, and a page structure search engines and people can both follow. Not a promise of rankings.",
        },
      ],
    },
    techStack: {
      label: "Tech stack",
      titleLead: "Tools I reach for — ",
      titleItalic: "and why.",
      intro:
        "Pick a tool to see where it fits. These are the things I use week to week — chosen because they keep sites fast, editable, and easy to hand over.",
      tablistLabel: "Tech stack",
      kinds: ["Framework", "Library", "Language", "Styling", "Language", "Runtime", "Workflow"],
      items: [
        {
          name: "Next.js",
          note: "App Router, metadata, and a production build that is straightforward to deploy.",
        },
        {
          name: "React",
          note: "Component structure for interfaces that stay understandable after the first version.",
        },
        {
          name: "TypeScript",
          note: "Types on the data and the UI so a content change does not become a runtime surprise.",
        },
        {
          name: "Tailwind CSS",
          note: "A consistent spacing and type system, without a stylesheet that drifts from the design.",
        },
        {
          name: "JavaScript",
          note: "Interaction, forms, and the glue between the page and whatever service it talks to.",
        },
        {
          name: "Node.js",
          note: "Server routes for contact forms, webhooks, and other work that should not live in the browser.",
        },
        {
          name: "Git & GitHub",
          note: "A history of the project you can return to, and a handover that is more than a zip file.",
        },
      ],
    },
    process: {
      label: "How I work",
      titleLead: "A calm process, from first call to ",
      titleItalic: "launch.",
      intro:
        "Six steps, each with something you can review. You always know what is happening, what is next, and what I need from you.",
      link: "See typical timelines",
      steps: [
        {
          index: "01",
          title: "Discovery",
          text: "I learn how the business makes money, who the site is for, and what has to be true on the day it launches.",
        },
        {
          index: "02",
          title: "Strategy",
          text: "Pages, priority, and the action each screen should support. The scope stays visible before design starts.",
        },
        {
          index: "03",
          title: "Design",
          text: "Type, grid, and interface decisions you can review in the browser before production code is written.",
        },
        {
          index: "04",
          title: "Development",
          text: "A responsive build, accessible components, and motion that supports the content instead of competing with it.",
        },
        {
          index: "05",
          title: "Testing",
          text: "The journeys that matter: forms, navigation, smaller screens, speed, and the browsers your customers actually use.",
        },
        {
          index: "06",
          title: "Launch",
          text: "Domain, deployment, a short handover, and a list of what you can change without opening the code.",
        },
      ],
    },
    rail: {
      label: "Selected work",
      eyebrow: "05 — Selected work",
      titleLead: "Work that speaks ",
      titleItalic: "for itself.",
      all: "All case studies",
      scroll: "Scroll to explore",
      projectsUnit: "projects",
      sample: "Sample",
      conceptFor: "Concept for {brand}",
      previewAlt: "{title} design preview",
      previewAltBrand: "{title} design preview for {brand}",
      coverAlt: "{title} design preview",
      viewCursor: "View",
    },
    cta: {
      eyebrow: "Have an idea?",
      titleLead: "Have an idea?",
      titleItalic: "Let’s build something great.",
      text: "Tell me a little about your business and what the site needs to do. I usually reply within two business days with honest thoughts and a clear next step.",
      primary: "Start a Project",
      secondary: "Read case studies",
    },
  },

  work: {
    hero: {
      index: "03",
      eyebrow: "My work",
      titleLead: "A gallery of things",
      titleItalic: "built with intent.",
      lead: "Websites, landing pages, online stores and interfaces — each chosen to show a different kind of problem and how the pieces fit together. Filter by the type of project closest to yours.",
      meta: {
        projects: "Projects in gallery",
        categories: "Categories",
        builtWith: "Built with",
        builtWithValue: "Next.js, React & TypeScript",
        status: "Status",
        statusValue: "Sample concepts — accepting new work",
      },
    },
    cta: {
      eyebrow: "See something that fits?",
      titleLead: "Your project could be",
      titleItalic: "the next one here.",
      text: "Tell me what you are launching or rebuilding. I will tell you honestly whether I am the right fit and what a sensible first step looks like.",
      primary: "Start a Project",
      secondary: "Read the case studies",
    },
  },

  workGallery: {
    filtersLabel: "Filter projects by category",
    all: "All",
    showing: "Showing {visible} of {total} projects",
    liveWebsite: "Live Website",
    liveAria: "Visit the live {title} website (opens in a new tab)",
    notLinked: "Live website not linked yet",
    viewDetails: "View Details",
    viewAria: "View details for {title}",
    conceptFor: "Concept for {brand}",
    sample: "Sample",
    techAria: "Technologies used",
    coverAlt: "{title} website design preview",
    coverAltBrand: "{title} website design preview for {brand}",
    emptyBefore: "No projects in this category yet. New work is added to ",
    emptyCode: "data/projects.ts",
    emptyAfter: " as it ships.",
    showAll: "Show all projects",
    cursorView: "View",
    durationType: "{duration} · {type}",
  },

  caseStudies: {
    hero: {
      index: "01",
      eyebrow: "Case studies",
      titleLead: "Case studies,",
      titleItalic: "explained in full.",
      lead: "Every project below follows the same arc: the business problem, the strategy behind the interface, the design direction, the build, and what actually shipped. Written to be read — not just skimmed as a gallery.",
      asideTitle: "Inside every case study",
      inside: [
        "The client’s problem, in plain words",
        "Goals the design had to serve",
        "Research, strategy & page structure",
        "Design direction & build process",
        "Desktop and mobile screenshots",
      ],
    },
    row: {
      viewCaseStudy: "View Case Study",
      viewAria: "View the {title} case study",
      coverAlt: "{title} website design preview",
      coverAltBrand: "{title} website design preview for {brand}",
      sample: "Sample",
      techAria: "Technologies used",
      duration: "Duration",
      projectType: "Project type",
      industry: "Industry",
      viewCursor: "View",
    },
    cta: {
      eyebrow: "Your project next",
      titleLead: "Want a project written up",
      titleItalic: "like this?",
      text: "Tell me what you are building. If it is a good fit, we start with a short discovery call and a written scope before any design work begins.",
      primary: "Start a Project",
      secondary: "Services & pricing",
    },
  },

  sampleNotice: {
    title: "Sample case study.",
    noBrand: "This entry uses a fictional demo brand; ",
    withBrand: "{brand} is a fictional demo brand; ",
    detail:
      "the copy, mockups and any figures below are template placeholders built to show the layout. Replace them in ",
    code: "data/projects.ts",
    detailAfter:
      " with a real project you have permission to show, then set ",
    flag: "isSample",
    detailEnd: " to false.",
    compact: "template content to replace.",
  },

  disabledAction: {
    title:
      "Live URL not linked yet. Add the real address in data/projects.ts when the site is online.",
  },

  caseStudy: {
    metaNotFound: "Case study not found",
    hero: {
      index: "Case study",
      eyebrow: "{category} · {year}",
      visitLive: "Visit live site",
      discussSimilar: "Discuss a similar project",
      notLinked: "Live website not linked yet",
      sampleNoLive:
        "This sample uses a fictional demo brand, so there is no live site to visit. When you replace it with a real project, add its URL to liveUrl in data/projects.ts and this button becomes a working link.",
      nonSampleNoLive:
        "The live URL has not been added yet. Set liveUrl in data/projects.ts to activate this link.",
    },
    metaLabels: {
      industry: "Industry",
      duration: "Duration",
      projectType: "Project type",
      role: "Role",
      year: "Year",
    },
    coverAlt: "{title} concept — desktop home page",
    coverAltBrand: "{title} concept — desktop home page for {brand}",
    coverCaptionSample:
      "Concept mockup created for this template — not a screenshot of a live client site.",
    coverCaptionReal: "Desktop home page.",
    tocTitle: "On this page",
    toc: {
      overview: "Project Overview",
      problem: "Client’s Problem",
      goals: "Goals",
      strategy: "Research & Strategy",
      design: "Design Direction",
      development: "Development Process",
      solution: "Final Solution",
      screenshots: "Screenshots",
      results: "Results",
      technologies: "Technologies Used",
    },
    sidebar: {
      eyebrow: "Have a similar project?",
      text: "Share a little about your business and I'll reply with honest thoughts and a clear next step.",
      cta: "Start a Project",
    },
    paletteLabel: "Palette",
    paletteNames: ["Warm Ivory", "Charcoal", "Soft Lime", "Pure White"],
    typographyLabel: "Typography",
    typographyDisplay: "Display",
    typographyItalic: "serif",
    typographyNote:
      "Bold sans-serif headlines with serif italic accents and mono labels, set on a 4 px spacing grid.",
    deliverableLabel: "What shipped",
    desktopCaption: "Desktop — home page",
    mobileCaption: "Mobile — home page",
    desktopAlt: "{title} desktop layout",
    desktopAltBrand: "{title} desktop layout for {brand}",
    mobileAlt: "{title} mobile layout",
    mobileAltBrand: "{title} mobile layout for {brand}",
    screenshotsPlaceholder: "Screenshots will be added when the project is ready to share.",
    sampleScreenshotsNote:
      "These previews are design mockups of the fictional demo brand, rendered for this template — they are not screenshots of a live client website.",
    resultsClientNote: "Verified outcome supplied by the client for this project.",
    noResultsNoteBefore:
      "No verified results are published for this project yet, so there is no Results section. When you can point to real numbers, add them to ",
    codeResults: "results",
    noResultsNoteMiddle: " in ",
    codeProjects: "data/projects.ts",
    noResultsNoteAfter: " and the section appears automatically.",
    prev: "Previous",
    next: "Next",
    techRoles: {
      Framework: "Framework",
      Library: "Library",
      Language: "Language",
      Styling: "Styling",
      Runtime: "Runtime",
      Animation: "Animation",
      Workflow: "Workflow",
      Tool: "Tool",
    },
    cta: {
      eyebrow: "Have a similar project?",
      titleLead: "Let’s build something",
      titleItalic: "worth writing up.",
      text: "Tell me what you are building and what success looks like. I usually reply within two business days.",
      primary: "Start a Project",
      secondary: "All case studies",
    },
  },

  services: {
    hero: {
      index: "04",
      eyebrow: "Services & pricing",
      titleLead: "Clear scope.",
      titleItalic: "Honest pricing.",
      titleThird: "Work you can stand behind.",
      lead: "Three ways to work together, depending on how much your business needs the site to do. Every package includes responsive design, performance care, and a direct line to the person doing the work.",
      asideTitle: "Not sure which fits?",
      asideText:
        "Start with the Professional package if you need more than one page. If your project needs a CMS, integrations or custom application logic, we scope it together under Premium.",
      asideLink: "Ask me directly",
    },
    packages: {
      label: "Packages",
      titleLead: "Pick a starting point. ",
      titleItalic: "We refine the rest together.",
      mostChosen: "Most chosen",
      investment: "Investment",
      editable: "Prices are editable placeholders",
      ctaAriaSuffix: " — go to the contact form",
      items: [
        {
          id: "starter",
          name: "Starter",
          audience: "For individuals and small businesses",
          priceLabel: "Starting from Rp 700.000",
          summary:
            "A single, well-structured page for an offer that needs to be understood quickly.",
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
          summary:
            "A multi-page site with a custom interface, written and built as one piece of work.",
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
          summary:
            "A fully custom build when the project needs a CMS, integrations, or richer interaction.",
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
      ],
      priceNote:
        "Every project is quoted after a short discovery conversation. The figures above are starting points and depend on scope, content, and integrations.",
    },
    comparison: {
      label: "Compare packages",
      titleLead: "What changes between ",
      titleItalic: "Starter, Professional and Premium.",
      intro:
        "A side-by-side view of scope and inclusions. Anything not listed can still be discussed — the scope is always agreed in writing first.",
      caption: "Comparison of the Starter, Professional and Premium packages",
      includedHeader: "What's included",
      recommended: "Recommended",
      included: "Included",
      notIncluded: "Not included",
      rows: [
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
      ],
    },
    addons: {
      label: "Add-ons",
      titleLead: "Useful extras, ",
      titleItalic: "priced separately.",
      intro:
        "Not every project needs these. When yours does, they are scoped as separate line items so you can see exactly what you are paying for.",
      editable: "Figures are editable placeholders",
      items: [
        {
          name: "Additional page",
          priceLabel: "Starting from Rp 250.000",
          detail:
            "Another page designed and built to match the site you already commissioned.",
        },
        {
          name: "Additional section",
          priceLabel: "Starting from Rp 100.000",
          detail:
            "Another page designed and built to match the site you already commissioned.",
        },
        {
          name: "CMS integration",
          priceLabel: "Starting from Rp 750.000",
          detail:
            "A content setup so your team can edit pages without changing the code. Scoped only when you need it.",
        },
        {
          name: "Copy support",
          priceLabel: "Starting from Rp 150.000",
          detail:
            "Help shaping page structure and headlines from material you provide. Not a substitute for a brand strategist.",
        },
        {
          name: "Extra language",
          priceLabel: "Starting from Rp 150.000",
          detail:
            "A second language on the pages already in scope, using copy you supply or approve.",
        },
        {
          name: "Booking or payment integration",
          priceLabel: "Starting from Rp 750.000",
          detail:
            "Connecting a third-party tool you already use. The tool’s own fees stay with that provider.",
        },
      ],
    },
    timeline: {
      label: "Timeline",
      titleLead: "From first call to launch, ",
      titleItalic: "without guesswork.",
      intro:
        "You always know which stage we are in. Each phase ends with something you can review before the next one begins.",
      note: "A typical schedule for a multi-page website. The final timeline is agreed in writing before work starts.",
      phases: [
        { phase: "Discovery", time: "1 week" },
        { phase: "Scope & structure", time: "1 week" },
        { phase: "Design", time: "1–2 weeks" },
        { phase: "Development", time: "2–4 weeks" },
        { phase: "Review & launch", time: "1 week" },
      ],
    },
    faq: {
      label: "FAQ",
      titleLead: "Questions worth",
      titleItalic: "asking first.",
      intro:
        "If your question is not here, send it through the contact form. I answer directly — no sales script.",
      cta: "Ask a question",
      items: [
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
      ],
    },
    cta: {
      eyebrow: "Custom project",
      titleLead: "Need something that doesn’t fit",
      titleItalic: "a package?",
      text: "A web application, a CMS-backed site, a booking flow, or something else entirely — describe it in a few sentences and I will tell you how I would approach it.",
      primary: "Describe your project",
      secondary: "Browse my work",
      footnote:
        "Typical reply time: within 2 business days. No obligation, no automated sales sequence.",
    },
  },

  contact: {
    hero: {
      index: "05",
      eyebrow: "Contact",
      titleLead: "Let’s Create Something",
      titleItalic: "Extraordinary Together.",
      lead: "Have a project in mind, or just a rough idea you want to talk through? Share a few details below and I will reply with honest thoughts, a clear next step, and no automated sales sequence.",
    },
    formCard: {
      eyebrow: "Project enquiry",
      title: "Tell me about your project.",
      introBefore: "Fields marked ",
      introStrong: "*",
      introAfter:
        " are required. The more context you give, the more useful my first reply will be.",
    },
    sidebar: {
      titleLead: "Currently taking on ",
      titleItalic: "new projects.",
      responseLabel: "Typical response time",
      locationLabel: "Where I work",
      locationValue: "Based in Indonesia · working remotely",
      noteBefore: "Response time and availability are editable in ",
      noteCode: "data/site-config.ts",
      noteAfter:
        ". You will get a real reply from me, not an autoresponder.",
    },
    channels: {
      eyebrow: "Other ways to reach me",
      notLinked: "Not linked yet",
      unlinkedAll:
        "None of the direct channels are linked yet, so the contact form above is the working way to get in touch. Add real addresses in ",
      unlinkedPartial:
        "Channels marked “Not linked yet” are waiting for a real address. Add each one in ",
      code: "data/site-config.ts",
      unlinkedEndAll: " to turn them into a working link.",
      unlinkedEndPartial: " to turn it into a working link.",
    },
    closing: {
      eyebrow: "Before you send",
      titleLead: "Great projects start with ",
      titleItalic: "a conversation.",
      text: "No pitch decks, no pressure, and no obligation. Tell me what you are trying to build and I will tell you plainly whether I can help, what it would take, and what I would do first.",
      readFirst: "Prefer to read first? ",
      compare: "Compare packages",
      middle: " or ",
      browse: "browse case studies",
      end: ".",
    },
  },

  contactForm: {
    formAria: "Project enquiry form",
    success: {
      eyebrow: "Message sent",
      titleBefore: "Thank you, ",
      titleItalic: "I’ll be in touch.",
      textBefore:
        "Your enquiry was delivered. {reader} reads every message personally and will reply to ",
      textAfter: " {responseTimeInline}.",
      another: "Send another message",
      browseWork: "Browse my work",
    },
    notConfigured: {
      title: "This form is not connected to an email service yet.",
      part1:
        "Messages sent from here will not be delivered until delivery is configured on the server: set ",
      part2: ", ",
      part3: " and ",
      part4: ", or a ",
      part5: ". See ",
      part6: " and the README. Nothing you type here is stored.",
    },
    interest: {
      prefix: "Interested in: ",
      clear: "Clear",
      note: "You can still tell me about a different scope below.",
    },
    fields: {
      name: { label: "Full Name", placeholder: "e.g. Rani Pratama" },
      email: { label: "Email", placeholder: "you@company.com" },
      company: {
        label: "Company / Business Name",
        optional: "Optional",
        placeholder: "Your company or business name",
      },
      projectType: { label: "Project Type", placeholder: "Select a project type" },
      budget: {
        label: "Estimated Budget",
        placeholder: "Select a budget range",
        helpBefore: "Ranges follow the ",
        helpLink: "services page",
        helpAfter: ". A rough figure is fine.",
      },
      message: {
        label: "Project Description",
        placeholder:
          "What are you building, who is it for, and what should the site help you achieve? Links to anything useful are welcome.",
        hint: "A few sentences is enough. Deadlines, existing site links and anything already decided are all helpful.",
      },
    },
    projectTypeLabels: [
      "Business Website",
      "Landing Page",
      "E-Commerce",
      "Corporate Website",
      "Portfolio Website",
      "Custom Web Application",
      "Not sure yet",
    ],
    budgetLabels: [
      "Starter range",
      "Professional range",
      "Premium range",
      "Not sure yet",
    ],
    packageLabels: {
      starter: "Starter",
      professional: "Professional",
      premium: "Premium",
      custom: "Custom project",
    },
    error: {
      title: "Your message was not sent.",
      devNoteBefore: "Developer note: configure Resend or a webhook (see ",
      devNoteCode: ".env.example",
      devNoteAfter: "), then send again. Nothing was stored.",
    },
    footer: {
      privacy:
        "Your details are only used to reply to this enquiry. No newsletter, no sharing, nothing stored on this site.",
      submit: "Send message",
      sending: "Sending…",
      sendingSr: "Sending your message.",
    },
    errors: {
      validation: "Please fix the highlighted fields and send the form again.",
      notConfigured:
        "This form is not connected to a delivery service yet, so your message was not sent.",
      rateLimited:
        "Too many messages from this connection. Please wait a few minutes and try again.",
      fallback:
        "Something went wrong and your message was not sent. Please try again in a few minutes.",
      network:
        "Network error — your message was not sent. Check your connection and try again.",
    },
    validation: {
      nameMin: "Please enter your full name.",
      emailInvalid: "Enter a valid email address.",
      projectTypeRequired: "Select a project type.",
      budgetRequired: "Select a budget range.",
      messageMin: "Add a few sentences about the project — at least 20 characters.",
      faxInvalid: "Unable to send this message.",
    },
  },

  blog: {
    hero: {
      index: "06",
      eyebrow: "Blog",
      titleLead: "Notes on building",
      titleItalic: "clear websites.",
      lead: "Short, practical writing about web design, performance, content structure, and the process of shipping a site that is still understandable six months later.",
    },
    empty: "No articles published yet. Check back soon.",
    readMore: "Read article",
    readAria: "Read the article: {title}",
    published: "Published {date}",
    back: "All articles",
    tagsLabel: "Tags",
    coverAlt: "{title} article cover",
    cta: {
      eyebrow: "Have a project in mind?",
      titleLead: "Let’s turn the idea into",
      titleItalic: "a clear website.",
      text: "Tell me a little about your business and what the site needs to do. I usually reply within two business days.",
      primary: "Start a Project",
      secondary: "See my work",
    },
  },

  api: {
    unsupportedMediaType: "Send the form as JSON.",
    payloadTooLarge: "The message is too long.",
    rateLimited: "Too many messages from this connection. Please wait a few minutes and try again.",
    invalidRequest: "The request could not be read.",
    invalidJson: "The request body is not valid JSON.",
    validationError: "Please check the highlighted fields and try again.",
    notConfigured:
      "This form is not connected to a delivery service yet, so your message was not sent. Email delivery still needs to be configured on the server.",
    deliveryFailed:
      "The message could not be delivered right now, so it was not sent. Please try again in a few minutes.",
    success: "Message sent.",
  },
};

export type Dictionary = typeof en;
