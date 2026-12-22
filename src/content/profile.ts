/**
 * Single source of truth for everything shown on the portfolio.
 * Edit this file to update the site — no other file needs to change.
 * Search for "TODO(rohan)" to find details that still need your input.
 */

import demoMedia from "./demo-media.json";
import { plans as pricingPlans, suites, ongoingPlans } from "./pricing";

/** A plan from src/content/pricing.ts, so FAQ answers quote plan details (never prices) from one place. */
function plan(slug: string) {
  const p = [...pricingPlans, ...suites, ...ongoingPlans].find((x) => x.slug === slug);
  // Fail the build on a typo rather than printing "undefined" on the site.
  if (!p) throw new Error(`profile.ts refers to unknown plan "${slug}"`);
  return p;
}

export type Clip =
  | "laptop" | "rocket" | "sparkles" | "wave" | "fire" | "trophy" | "brain" | "gear" | "globe"
  | "coffee" | "bulb" | "star" | "grad" | "briefcase" | "mail" | "bolt" | "puzzle" | "package"
  | "cloud" | "tools" | "phone" | "palette" | "chart" | "lock" | "database" | "cart" | "game"
  | "money" | "dev" | "target" | "party" | "shield" | "toy" | "factory" | "truck" | "dog"
  | "plug" | "health" | "bags";

export type Accent = "lilac" | "peach" | "mint" | "sky" | "pink" | "butter";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  category: string;
  /** The client's trade, for industry search and /industries pages. */
  industry: IndustrySlug;
  /** Sub-sector slug within `industry` (see `industries` below). */
  sector: string;
  /** Extra search terms not already in the copy. */
  keywords?: string[];
  clip: Clip;
  accent: Accent;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Poster image in /public (recorded by `npm run record:demos`). */
  poster?: string;
  /** Short muted loop in /public (recorded by `npm run record:demos`). */
  video?: string;
  featured?: boolean;
  /** Label shown on the media frame when there is no live URL (e.g. desktop software). */
  mediaLabel?: string;
  /** Extra detail for the /projects/[slug] case-study page. */
  caseStudy?: {
    role: string;
    timeline: string;
    sections: { heading: string; body: string }[];
  };
};

export type SkillGroup = {
  title: string;
  clip: Clip;
  accent: Accent;
  /** Each item may map to a brand icon by its simple-icons slug. */
  items: { name: string; icon?: string }[];
};

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  location?: string;
  clip: Clip;
  points: string[];
};

export const profile = {
  name: "Rohan Mondal",
  firstName: "Rohan",
  role: "Full-Stack Developer",
  /** Big gradient line in the hero heading — phrased the way clients search. */
  heroTitle: "Web & App Tech Partner",
  location: "Kolkata, India",
  timezone: "IST (UTC+05:30)",
  openToWork: true,
  /** Shown in the hero and footer badges while `openToWork` is true. */
  availability: "Available for new projects",
  /**
   * Real client testimonials only, used with the client's permission. Never invent these.
   * The homepage section stays hidden while the list is empty. `project` is a project slug.
   */
  testimonials: [] as { quote: string; name: string; role: string; company: string; project?: string; country?: string }[],
  /** Real clients for the "Trusted by" strip (project slug + where the client is based). */
  trustedBy: [
    { project: "containers-unlimited", country: "USA" },
    { project: "atc-shipping-containers", country: "UK" },
    { project: "sauna-shop", country: "UK" },
    { project: "container-galerie", country: "Germany" },
    { project: "euro-agro-fertilizers", country: "Netherlands" },
    { project: "newco", country: "Canada" },
    { project: "hashtag-tourism", country: "UAE" },
    { project: "yunjing-technology", country: "China" },
    { project: "wowei-lighting", country: "China" },
    { project: "nour-skin", country: "Morocco" },
    { project: "toyco-india", country: "India" },
    { project: "rupashi-enterprise", country: "India" },
  ],
  /** Offer shown when a search finds no project for a visitor's industry. `{business}` is replaced with their search, e.g. "hotel". */
  demoOffer: {
    title: "Get a free {business} mockup in 3–4 working hours",
    body: "Tell me about your business and I'll design a mockup of your homepage or online store, using your own products or content. Free, with no obligation, so you can see it before you decide.",
    smallPrint: "Mon–Sat, 10 AM–8 PM IST (04:30–14:30 UTC) · no obligation",
    whatsapp: "Hi Rohan, I'd like a free {business} mockup.",
  },
  email: "rohanmondalpc@gmail.com",
  phone: "+91 96744 78909",
  phoneHref: "tel:+919674478909",
  /** WhatsApp chat link (digits only, with country code) and the message it starts with. */
  whatsapp: "https://wa.me/919674478909?text=" + encodeURIComponent("Hi Rohan, I saw your portfolio and would like to connect."),
  siteUrl: "https://rohanmondal.vercel.app",
  /** Resume PDF in /public. Leave empty to hide the download button. */
  resumeUrl: "/resume.pdf",
  /** Your photo in /public. Leave empty to show a 3D avatar instead. */
  photo: "/3d/me.png",
  spokenLanguages: ["English", "Hindi", "Bengali"],

  headline: "Websites, online stores, apps, software, SEO and automation. One partner who takes the work off your plate and stays responsible for it.",
  intro:
    "Based in Kolkata, India. I work with agencies under their brand and with businesses directly: per project, weekly, on a monthly care plan or as your dedicated developer.",

  /** Search-engine title and description for the homepage. */
  seo: {
    title: "Web & App Tech Partner in Kolkata | Rohan Mondal",
    description:
      "Tech partner in Kolkata, India for agencies and businesses: websites, online stores, apps, software, SEO and automation. Reply in 4 working hours.",
    keywords: [
      "tech partner for small business",
      "technical partner for startups",
      "white label web development",
      "white label developer for agencies",
      "outsource web development India",
      "hire web developer",
      "website development services",
      "mobile app developer",
      "React Native developer",
      "Next.js developer",
      "Shopify developer",
      "WordPress developer",
      "e-commerce website development",
      "web developer India",
      "web developer Kolkata",
      "website designer Kolkata",
      "online store development",
      "SEO services India",
      "business automation",
      "Shopify developer India",
      "WooCommerce developer",
      "website development cost India",
      "app developer West Bengal",
    ],
    /** Google Search Console HTML-tag token (the `content` value only). */
    googleSiteVerification: "2JJ5lMQpeFBrQE6BnyPWafH9YYeLrwio-366_MibMqk",
  },

  about: [
    "I'm a Computer Science graduate (B.Sc, 2023) and GATE 2023 CS qualifier based in Kolkata, India. Since then I've shipped {projectsShipped} production websites, online stores and apps for startups, B2B brands, agencies and online sellers.",
    "I work as a tech partner, not a one-off hire. I take a problem off your plate, build the solution and stay responsible for it after launch: updates, fixes and the next improvement. Websites, stores, web apps, mobile apps, SEO and automation all come from the same person, so nothing gets lost between people.",
    "Agencies use me as an extra developer under their brand. Businesses use me as their go-to person for their website, store or app. Either way, you choose per project (a fixed price agreed upfront) or weekly (stop any week, no contract). I work with clients in the US, the UK, Germany, Canada, the UAE, the rest of Europe, Asia and India, in English, Hindi and Bengali.",
  ],

  /** `primary` ones also appear in the hero; every account appears in Contact and the footer. */
  socials: [
    { label: "GitHub", href: "https://github.com/rohanboy17", icon: "github", primary: true },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/rohanboy17/", icon: "linkedin", primary: true },
    { label: "X", href: "https://x.com/rohan_boy_17", icon: "x", primary: true },
    { label: "Instagram", href: "https://www.instagram.com/rohan_x_mondal", icon: "instagram" },
    { label: "Threads", href: "https://www.threads.com/@rohan_x_mondal", icon: "threads" },
    { label: "Facebook", href: "https://www.facebook.com/rohanwebdesignerkolkata", icon: "facebook" },
    { label: "YouTube", href: "https://youtube.com/@rohanmondal09", icon: "youtube" },
  ] as { label: string; href: string; icon: string; primary?: boolean }[],

  skills: [
    {
      title: "Frontend",
      clip: "palette",
      accent: "lilac",
      items: [
        { name: "Next.js", icon: "nextdotjs" },
        { name: "React", icon: "react" },
        { name: "TypeScript", icon: "typescript" },
        { name: "JavaScript", icon: "javascript" },
        { name: "Tailwind CSS", icon: "tailwindcss" },
        { name: "Framer Motion", icon: "framer" },
        { name: "Three.js", icon: "threedotjs" },
        { name: "Bootstrap", icon: "bootstrap" },
      ],
    },
    {
      title: "Backend",
      clip: "gear",
      accent: "peach",
      items: [
        { name: "Node.js", icon: "nodedotjs" },
        { name: "Express", icon: "express" },
        { name: "REST APIs" },
        { name: "NextAuth / JWT" },
        { name: "Zod", icon: "zod" },
        { name: "PHP", icon: "php" },
        { name: "Razorpay", icon: "razorpay" },
      ],
    },
    {
      title: "Databases",
      clip: "database",
      accent: "mint",
      items: [
        { name: "PostgreSQL", icon: "postgresql" },
        { name: "Prisma", icon: "prisma" },
        { name: "Drizzle ORM", icon: "drizzle" },
        { name: "Firebase", icon: "firebase" },
        { name: "MySQL", icon: "mysql" },
      ],
    },
    {
      title: "Languages & CS",
      clip: "brain",
      accent: "butter",
      items: [
        { name: "Data Structures & Algorithms" },
        { name: "Java", icon: "openjdk" },
        { name: "C", icon: "c" },
        { name: "C++", icon: "cplusplus" },
        { name: "Python", icon: "python" },
        { name: "C#" },
        { name: "SQL" },
      ],
    },
    {
      title: "Commerce & CMS",
      clip: "cart",
      accent: "pink",
      items: [
        { name: "Shopify (Liquid)", icon: "shopify" },
        { name: "WooCommerce", icon: "woocommerce" },
        { name: "WordPress", icon: "wordpress" },
        { name: "Sanity", icon: "sanity" },
      ],
    },
    {
      title: "Cloud & DevOps",
      clip: "cloud",
      accent: "sky",
      items: [
        { name: "Vercel", icon: "vercel" },
        { name: "Docker", icon: "docker" },
        { name: "GitHub Actions", icon: "githubactions" },
        { name: "Cloudinary", icon: "cloudinary" },
        { name: "Git", icon: "git" },
      ],
    },
  ] satisfies SkillGroup[],

  projects: [
    // ---------- Featured: ranked by impact — live products with real users and payments first ----------
    {
      slug: "signawaydocs",
      title: "SignawayDocs",
      tagline: "Multi-company agreement & e-signature platform",
      category: "Full-stack SaaS",
      industry: "finance",
      sector: "legal",
      clip: "shield",
      accent: "mint",
      problem:
        "Companies were preparing agreements by email and collecting signatures on loose PDFs, with no reliable audit trail.",
      solution:
        "Built an invitation-only platform with company workspaces, a protected signer journey, append-only audit history and deterministic PDF finalisation.",
      highlights: [
        "Laravel 13 + React 19 through Inertia, with invitation-only auth, TOTP MFA and recovery codes",
        "Browser field placement with PDF.js; Python (pypdf, ReportLab) produces signed PDFs and audit certificates",
        "Queues, scheduled jobs, a full Docker dev stack and an automated test suite",
      ],
      stack: ["Laravel 13", "PHP 8.4", "React 19", "TypeScript", "Inertia", "Tailwind CSS", "MySQL", "Python", "Docker"],
      liveUrl: "https://signawaydocs.com",
      featured: true,
      caseStudy: {
        role: "Full-stack developer — architecture, backend, signing flow and PDF pipeline",
        timeline: "2026",
        sections: [
          {
            heading: "The challenge",
            body: "Signatures only matter if they can be proven later. The platform had to let several companies prepare agreements, invite signers safely, and produce a final PDF that nobody could quietly change afterwards.",
          },
          {
            heading: "What I built",
            body: "A Laravel 13 application with a React 19 + TypeScript front end rendered through Inertia. Platform admins create companies and invite owners; owners invite their team. Signers follow a protected journey; every action is written to an append-only audit history. Fields are placed on the document in the browser with PDF.js, and a Python worker (pypdf, ReportLab, Pillow) generates the completed PDF and its audit certificate. Authentication uses Laravel Fortify with verified email, TOTP MFA and recovery codes.",
          },
          {
            heading: "Result",
            body: "A production platform live at signawaydocs.com, with a reproducible Docker environment (PHP 8.4, MySQL 8.4, Node 24, queue, scheduler, Mailpit) and tests.",
          },
        ],
      },
    },
    {
      slug: "routequire",
      title: "RouteQuire Telecom Suite",
      tagline: "Call-route testing & fraud monitoring for VoIP carriers",
      category: "Full-stack SaaS + Android",
      industry: "technology",
      sector: "telecom",
      clip: "phone",
      accent: "sky",
      problem:
        "VoIP carriers were losing money to poor routes and false answer supervision, with no hard evidence to take back to their vendors.",
      solution:
        "Built a self-hostable suite that places test calls through Asterisk, captures CDR and SIP evidence, and turns it into dashboards and shareable reports — plus a Traffic Monitor for scam keywords and DTMF.",
      highlights: [
        "Express + PostgreSQL API with JWT auth, roles, audit logs, trials and Stripe-ready subscriptions",
        "React dashboard with KPIs, trend charts and SIP-error drill-downs; Android app via Capacitor",
        "Asterisk AMI call origination, scheduled test batches and emailed CSV reports",
      ],
      stack: ["Node.js", "Express", "PostgreSQL", "React", "Capacitor (Android)", "Asterisk", "Stripe", "Docker"],
      liveUrl: "https://routequire.com",
      featured: true,
      caseStudy: {
        role: "Full-stack developer — API, dashboard, telephony integration and Android build",
        timeline: "2026",
        sections: [
          {
            heading: "The challenge",
            body: "Carriers needed proof: which routes connect, which ones fake an answer, and what a real call actually did on the wire. That evidence lives deep in Asterisk logs and SIP traces that nobody reads.",
          },
          {
            heading: "What I built",
            body: "An Express API on PostgreSQL that schedules test batches (ANI, destinations, routes, pacing, retries), originates calls through the Asterisk Manager Interface and ingests CDR, SIP-trace and hangup evidence through dialplan webhooks. A React dashboard turns it into KPIs, trend charts, route comparisons and drill-down run details, with token-based public report links. A separate Traffic Monitor product transcribes inbound sample calls locally and raises keyword and DTMF alerts. The web app also ships as an Android app with Capacitor.",
          },
          {
            heading: "Result",
            body: "A production telecom product live at routequire.com, with signup, email verification, trials, subscriptions, support tickets, recording retention rules and Docker Compose deployment.",
          },
        ],
      },
    },
    {
      slug: "toyco-india",
      title: "Toyco India Marketplace",
      tagline: "SEO-first multi-vendor toy marketplace",
      category: "E-commerce platform",
      industry: "retail",
      sector: "toys",
      clip: "toy",
      accent: "butter",
      problem:
        "A toy brand wanted its own marketplace where many sellers could list products, without giving up SEO to big platforms.",
      solution:
        "Designed a full marketplace: storefront, seller onboarding with KYC, admin operations, carts, coupons and orders — all typed end-to-end.",
      highlights: [
        "Customer, seller and admin roles with cookie-based JWT auth",
        "PostgreSQL schema for vendors, KYC, catalogue, carts, coupons and orders",
        "Structured data, sitemap and metadata on every product page for SEO",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Zod", "JWT (jose)", "AWS S3"],
      liveUrl: "https://toyco-india-marketplace.vercel.app",
      featured: true,
      caseStudy: {
        role: "Full-stack developer — architecture, data model, APIs and UI",
        timeline: "2026",
        sections: [
          {
            heading: "The challenge",
            body: "A marketplace has three very different users — shoppers, sellers and admins — and each needs its own tools while sharing one catalogue.",
          },
          {
            heading: "What I built",
            body: "A Prisma/PostgreSQL model covering users, roles, vendors, KYC documents, brands, products, carts, coupons and orders. Seller APIs handle onboarding, KYC uploads and product submissions; admin APIs handle categories, vendors, coupons and bulk CSV import. Every input is validated with Zod.",
          },
          {
            heading: "Result",
            body: "An SEO-ready storefront with product and breadcrumb structured data, PWA manifest and fast server-rendered pages.",
          },
        ],
      },
    },
    {
      slug: "containers-unlimited",
      title: "Containers Unlimited LLC",
      tagline: "WooCommerce store for a US shipping-container supplier",
      category: "WordPress / WooCommerce",
      industry: "logistics",
      sector: "containers",
      clip: "truck",
      accent: "peach",
      problem:
        "A US container and modular-building supplier needed to sell online from a modern store instead of its dated old website.",
      solution:
        "Built a custom WordPress theme and companion plugin on WooCommerce, migrated the catalogue, and shipped a steady stream of client-approved releases.",
      highlights: [
        "Custom theme + companion plugin with versioned releases, live in production",
        "Catalogue and content migration from the client's previous site",
        "Checkout tailored to bank-transfer payments, delivery timelines and quotes",
      ],
      stack: ["WordPress", "WooCommerce", "PHP", "JavaScript", "Custom theme & plugin"],
      liveUrl: "https://containersunlimitedllc.com",
      featured: true,
    },
    {
      slug: "martin-luxury",
      title: "Martin Luxury Watches & Jewelry",
      tagline: "Boutique store for luxury watches, fine jewelry and bags",
      category: "E-commerce website",
      industry: "retail",
      sector: "jewelry",
      keywords: ["luxury watches", "pre-owned watches", "crypto payments", "boutique"],
      clip: "star",
      accent: "butter",
      problem:
        "A luxury boutique sells one-of-a-kind watches and jewelry, so every listing needed full specifications and no piece could ever be sold twice.",
      solution:
        "Built a PHP storefront with card, bank-wire and crypto checkout, a stock-safe reservation system and a staff admin that won't publish incomplete listings.",
      highlights: [
        "Card, bank wire and crypto (BTC, ETH, USDC, USDT) checkout with timed holds on each unique piece",
        "Staff admin for orders, products and enquiries, with 32 required spec fields for every watch",
        "Cinematic motion with no libraries: intro reveal, draggable carousel, page transitions",
      ],
      stack: ["PHP 8.3", "PostgreSQL (Neon)", "Stripe", "JavaScript", "CSS", "Vercel"],
      liveUrl: "https://martin-luxury-watches-jewelry.vercel.app",
      featured: true,
      caseStudy: {
        role: "Designer and full-stack developer: storefront, payments, admin and deployment",
        timeline: "2026",
        sections: [
          {
            heading: "The challenge",
            body: "Every piece is unique, so two buyers must never pay for the same watch, and luxury buyers expect complete specifications before they spend. The client also wanted card, bank-wire and crypto payments, and the legal name \"…, Inc.\" shown consistently everywhere.",
          },
          {
            heading: "What I built",
            body: "A PHP 8.3 storefront running on Vercel with a Neon Postgres database. Collections for watches, jewelry, bags and new arrivals have filters kept in the URL, and product pages have a swipe gallery and grouped specifications. At checkout the piece is rechecked under a lock and reserved: 30 minutes for card, 60 for crypto and 3 days for wire, and expired holds return it to stock automatically. The staff admin manages orders, products and enquiries, and won't publish a listing with missing specs, a short description or no photos.",
          },
          {
            heading: "Result",
            body: "A complete, working store, live for client review with sample products and prices, plus enquiry forms for sourcing a piece, custom jewelry and private consultations. It's fully usable without JavaScript, and motion switches off for visitors who prefer reduced motion.",
          },
        ],
      },
    },
    {
      slug: "atc-shipping-containers",
      title: "ATC Shipping Containers",
      tagline: "UK shipping-container store with delivered prices and postcode checks",
      category: "WordPress / WooCommerce",
      industry: "logistics",
      sector: "containers",
      keywords: ["shipping containers UK", "container depot", "postcode delivery", "one-trip containers"],
      clip: "truck",
      accent: "butter",
      problem:
        "A UK container depot sells new, one-trip and used containers, and buyers wanted to know two things fast: what a container costs delivered to them, and whether the size fits.",
      solution:
        "Built the WooCommerce store on a WordPress block theme with a custom redesign plugin: size and condition filters, VAT-inclusive delivered prices, postcode delivery checks, and product photos that always show the whole unit.",
      highlights: [
        "Postcode delivery check and VAT-inclusive prices on every container",
        "460-product catalogue imported, with SEO-rewritten titles and descriptions",
        "Premium redesign shipped as versioned releases, from 1.2 to 3.2",
      ],
      stack: ["WordPress", "WooCommerce", "PHP", "JavaScript", "Elementor", "Custom plugin"],
      liveUrl: "https://atcshippingcontainer.uk",
      featured: true,
    },
    {
      slug: "container-galerie",
      title: "Container Galerie",
      tagline: "Motion-rich German container shop built from scratch in PHP",
      category: "E-commerce website",
      industry: "logistics",
      sector: "containers",
      keywords: ["Seecontainer kaufen", "Lagercontainer", "German online shop", "GSAP"],
      clip: "package",
      accent: "sky",
      problem:
        "A German container seller rejected its first redesign. It wanted a bold, image-rich shop that feels alive and premium, where buying a 10, 20 or 40 ft container is easy.",
      solution:
        "Built a new storefront with no WordPress and no database: instant shop filters, a size visualiser, a postcode delivery check on an animated map of Germany, a cart with a 19% VAT breakdown, and a 3-step quote form.",
      highlights: [
        "Size visualiser draws containers to scale next to a person and a car",
        "Instant filters, live search, wishlist, compare and quick view",
        "GSAP, ScrollTrigger and Lenis motion that switches off for reduced-motion visitors",
      ],
      stack: ["PHP 8", "JavaScript", "GSAP", "Lenis", "Swiper", "CSS", "Vercel"],
      liveUrl: "https://container-galerie-storefront.vercel.app",
    },
    {
      slug: "sauna-shop",
      title: "Sauna Shop Ltd",
      tagline: "UK sauna and spa store with a 10,000-record catalogue",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "home",
      keywords: ["sauna shop", "hot tubs", "spa equipment", "UK online store", "WooCommerce import"],
      clip: "fire",
      accent: "peach",
      problem:
        "A UK sauna retailer needed thousands of products moved into WooCommerce intact, and a store the team could edit without touching code.",
      solution:
        "Imported and audited the full catalogue, built an editable homepage, header and footer through a custom visual-editor plugin, and wrote the About page and store policies.",
      highlights: [
        "3,584 products and 6,677 variants imported: 10,261 records, all audited",
        "Gallery repair for 1,002 products, with categories, prices and stock reconciled",
        "Every homepage section, menu and notice editable from WordPress",
      ],
      stack: ["WordPress", "WooCommerce", "PHP", "Python", "Custom block plugin"],
      liveUrl: "https://saunashopltd.co.uk",
      featured: true,
    },
    {
      slug: "watch-project-21",
      title: "Watch Project 21",
      tagline: "Multi-seller marketplace for fine watches",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "marketplaces",
      keywords: ["watch marketplace", "multi-vendor", "Dokan", "independent watch sellers", "escrow"],
      clip: "star",
      accent: "lilac",
      problem:
        "A watch marketplace had to bring 36 independent sellers and more than 10,000 listings online, each with full photo galleries, before it could launch.",
      solution:
        "Audited the site, set up the seller accounts, built a bulk importer, and shipped a launch-tools plugin that checks every listing before it goes public.",
      highlights: [
        "10,571 listings and 77,296 images imported to 36 sellers, with zero import errors",
        "Launch-tools plugin with review holds and safety checks before publishing",
        "Mobile shop and gallery fixes, checked at phone width",
      ],
      stack: ["WordPress", "WooCommerce", "Dokan", "PHP", "Python"],
      liveUrl: "https://watch-project21.com",
    },
    {
      slug: "odms",
      title: "ODMS",
      tagline: "B2B fashion, bridal and uniform supply store",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "fashion",
      keywords: ["B2B fashion", "bridal wear", "uniforms in bulk", "dropshipping catalogue", "WooCommerce"],
      clip: "bags",
      accent: "pink",
      problem:
        "A supplier of evening wear, bridal, shoes, bags and bulk uniforms needed one store that sells to retail buyers and B2B accounts in several countries.",
      solution:
        "Built the WooCommerce catalogue and imported products from several supplier spreadsheets, including dropshipping hubs for beauty products and medical scrubs.",
      highlights: [
        "1,000+ products imported from mixed supplier spreadsheets",
        "Separate catalogue hubs for beauty products and medical scrubs",
        "B2B bulk-order pages alongside the retail store",
      ],
      stack: ["WordPress", "WooCommerce", "PHP", "CSV import"],
      liveUrl: "https://odmsl.com",
    },
    {
      slug: "schengen-simplified",
      title: "Schengen Simplified",
      tagline: "France visa landing page for a visa consultancy",
      category: "WordPress",
      industry: "travel-hospitality",
      sector: "travel-agencies",
      keywords: ["France visa", "Schengen visa", "visa consultant", "Elementor landing page"],
      clip: "globe",
      accent: "butter",
      problem:
        "A visa consultancy needed a France visa page that looks premium and walks applicants through the Schengen process clearly.",
      solution:
        "Designed and built a black-and-gold Elementor landing page with visa details, documents, a government-fee breakdown, process, reviews and FAQs, and a sticky pay-now bar that keeps the next step in view.",
      highlights: [
        "Sticky pay-now and eligibility bar, plus section tabs for fast scanning",
        "Generated from a structured content file, yet fully editable in Elementor",
        "Luxury black-and-gold design with light scroll effects",
      ],
      stack: ["WordPress", "Elementor", "JavaScript", "CSS"],
      liveUrl: "https://desiresoftsolution.com/sgvisa/france-visa-new/",
    },
    {
      slug: "business-review-live",
      title: "Business Review Live",
      tagline: "Speed, security and accessibility fixes for a business news site",
      category: "WordPress",
      industry: "education-media",
      sector: "news",
      keywords: ["WordPress audit", "site speed", "WordPress security", "accessibility", "news website"],
      clip: "chart",
      accent: "mint",
      problem:
        "A business news site built by another team was slow and had outdated plugins and accessibility gaps. The owner needed an audit and fixes that wouldn't break it.",
      solution:
        "Ran a 56-point audit, then fixed it step by step: local fonts, image preloads, plugin and security updates and accessibility, with before-and-after checks.",
      highlights: [
        "News page speed score raised from 82 to 95 on desktop",
        "100 accessibility score on the checked mobile and desktop pages",
        "Security updates and plugin review with full backups first",
      ],
      stack: ["WordPress", "PHP", "Lighthouse", "Wordfence"],
      liveUrl: "https://businessreviewlive.com",
    },
    {
      slug: "mediplus-berlin",
      title: "Mediplus Berlin",
      tagline: "Link audit and clean-up for a German online pharmacy",
      category: "WordPress",
      industry: "healthcare",
      sector: "pharmacy",
      keywords: ["online pharmacy", "Apotheke", "broken links", "WordPress audit", "Elementor"],
      clip: "health",
      accent: "mint",
      problem:
        "An online pharmacy in Berlin had dead links across its information pages, which hurt both visitors and search rankings.",
      solution:
        "Audited 30 pages and posts (462 links, 72 unique URLs) and removed every dead link in Elementor, then checked each changed page live.",
      highlights: [
        "72 dead links removed across 10 pages and posts",
        "Every source page confirmed live, with no 404s",
        "Changes made in Elementor, so the client can keep editing",
      ],
      stack: ["WordPress", "Elementor", "Python"],
      // Link withdrawn 5 Dec 2026: mediplus-berlin.de now lists controlled drugs (cocaine, opioids,
      // ketamine) in its menu, which the portfolio must not link to.
      mediaLabel: "Client site · link withdrawn",
    },
    {
      slug: "gigresource-dashboard",
      title: "GigResource Dashboard",
      tagline: "Client dashboard redesign for an events gig platform",
      category: "Dashboard UI",
      industry: "technology",
      sector: "gig",
      keywords: ["dashboard redesign", "SaaS UI", "design system", "React prototype", "UX"],
      clip: "chart",
      accent: "lilac",
      problem:
        "An events gig platform's client dashboard had grown cluttered across 160+ screens, so bookings, requests and agreements were hard to find.",
      solution:
        "Redesigned it as a working React prototype with a token-based design system, responsive sidebar modes and before-and-after boards for every screen.",
      highlights: [
        "163 screens redesigned with before-and-after comparisons",
        "Design tokens, role themes and component state boards",
        "Responsive from a wide desktop down to mobile",
      ],
      stack: ["React", "TypeScript", "Vite", "CSS custom properties"],
      liveUrl: "https://gigresource-dashboard-redesign.vercel.app",
    },
    {
      slug: "vedic-kaya",
      title: "Vedic Kaya",
      tagline: "Custom Shopify theme for an Ayurvedic wellness brand",
      category: "Shopify",
      industry: "retail",
      sector: "beauty",
      keywords: ["Ayurveda", "wellness store", "Shopify theme", "Figma to Shopify", "herbal products"],
      clip: "sparkles",
      accent: "mint",
      problem:
        "An Ayurvedic wellness brand had a Figma design and needed it built as a Shopify theme the team could edit without a developer.",
      solution:
        "Built a custom theme from the Figma file, with sections for bundles, collections, reviews and product cards, each with its own desktop and mobile controls.",
      highlights: [
        "Pixel-matched to the Figma design on desktop and mobile",
        "Every section editable in Shopify's theme editor, without code",
        "Store-management guide written for the client",
      ],
      stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
      poster: "/projects/vedic-kaya.jpg",
      mediaLabel: "Shopify theme · in client review",
    },
    {
      slug: "scene-and-song",
      title: "Scene & Song",
      tagline: "Bollywood party game for the living-room TV",
      category: "Full-stack web app",
      industry: "technology",
      sector: "gaming",
      keywords: ["party game", "Bollywood quiz", "second screen", "PHP game"],
      clip: "party",
      accent: "pink",
      problem:
        "Party quizzes usually mean everyone crowds around one phone. I wanted a game where the TV shows the clue and the host runs it from their phone.",
      solution:
        "Built a shared-screen game: the host makes a room, opens a receiver link on the TV, and plays rounds of emoji movie clues and fill-in-the-lyrics.",
      highlights: [
        "Host phone and TV receiver linked by a shareable room link",
        "Custom rounds: add your own emoji clues and lyric passages",
        "Server-rendered PHP with lightweight vanilla JavaScript",
      ],
      stack: ["PHP 8.3", "JavaScript", "CSS", "Vercel"],
      liveUrl: "https://scene-and-song.vercel.app",
    },
    {
      slug: "yunjing-technology",
      title: "Yunjing Technology",
      tagline: "Advanced-materials company website",
      category: "Next.js website",
      industry: "manufacturing",
      sector: "materials",
      clip: "star",
      accent: "sky",
      problem: "A materials-science company had to explain MAX phases and MXenes to industrial buyers.",
      solution: "A production Next.js site that turns deep science into clear, visual product stories.",
      highlights: ["Clear science storytelling", "Fast static rendering"],
      stack: ["Next.js", "React", "TypeScript"],
      liveUrl: "https://yunjing-technology.vercel.app",
      repoUrl: "https://github.com/rohanboy17/yunjing-technology",
      featured: true,
    },
    {
      slug: "shine-li-atelier",
      title: "Shine Li Atelier",
      tagline: "Editorial website for a Beijing hat designer",
      category: "Creative frontend",
      industry: "retail",
      sector: "fashion",
      clip: "palette",
      accent: "pink",
      problem: "An independent hat designer in Beijing wanted its website to feel like a printed lookbook, not another template store.",
      solution:
        "Designed and built an editorial, motion-rich Next.js experience with bold typography, kinetic marquees and art-directed imagery.",
      highlights: [
        "Art-directed layouts and kinetic typography",
        "Next.js App Router with a Drizzle-ready data layer",
        "Responsive, fast and accessible",
      ],
      stack: ["Next.js", "React", "TypeScript", "Drizzle ORM", "CSS animation"],
      liveUrl: "https://shine-li-atelier.vercel.app",
      featured: true,
    },

    // ---------- More work: ranked by design quality, best first (the homepage shows the first nine) ----------
    {
      slug: "aureve",
      title: "AUREVE",
      tagline: "Luxury handbag & watch boutique on OpenCart",
      category: "OpenCart",
      industry: "retail",
      sector: "fashion",
      clip: "bags",
      accent: "lilac",
      problem: "A dense perfume template had to become a calm, premium multi-brand boutique for handbags and watches.",
      solution: "Rebuilt the OpenCart 4 + Journal 3 storefront front end with an editorial layout, campaign imagery and a bilingual English/Chinese experience.",
      highlights: ["Editorial luxury art direction", "English / Chinese storefront"],
      stack: ["OpenCart", "Journal 3", "PHP", "JavaScript", "CSS"],
      liveUrl: "https://www.affluxcollect.com",
    },
    {
      slug: "forge74",
      title: "Forge74 Industrial",
      tagline: "Interactive heavy-equipment supply experience",
      category: "Brand website",
      industry: "manufacturing",
      sector: "machinery",
      clip: "factory",
      accent: "peach",
      problem: "An equipment supplier needed to look as strong online as its machines.",
      solution: "A bold, animated, responsive experience built for speed.",
      highlights: ["Scroll-driven motion", "Fully responsive"],
      stack: ["Vite", "JavaScript", "CSS"],
      liveUrl: "https://forge74-industrial-experience.vercel.app",
    },
    {
      slug: "wolf-rocks",
      title: "Wolf Rocks · 狼山石",
      tagline: "Luxury Chinese homepage for a rare-stone brand",
      category: "Brand website",
      industry: "retail",
      sector: "jewelry",
      clip: "sparkles",
      accent: "mint",
      problem: "A Yinshan collector-stone brand needed a homepage that feels like a gallery, not a catalogue, for buyers of one-of-a-kind pieces.",
      solution: "An editorial, Chinese-language homepage with collection showcases, origin storytelling and a calm, museum-like pace.",
      highlights: ["Editorial luxury art direction", "Full Chinese-language (zh-CN) content"],
      stack: ["Next.js", "React", "TypeScript", "Vite (vinext)", "Tailwind CSS"],
      liveUrl: "https://jade-homepage-teal.vercel.app",
    },
    {
      slug: "ads-advanced-device-systems",
      title: "ADS Advanced Device Systems",
      tagline: "B2B medical-device platform website",
      category: "B2B website",
      industry: "healthcare",
      sector: "medical-devices",
      clip: "health",
      accent: "sky",
      problem: "A medical-device maker needed a site that turns technical buyers into quote requests.",
      solution: "Multi-route catalogue with product detail, buyer solutions, OEM/ODM and a persistent quote list.",
      highlights: ["Quote list that persists across pages", "Conversion-focused buyer journeys"],
      stack: ["Next.js", "TypeScript", "Drizzle ORM"],
      liveUrl: "https://ads-advanced-device-systems.vercel.app",
    },
    {
      slug: "tg-packaging",
      title: "TG Packaging",
      tagline: "Cosmetic-packaging manufacturer site",
      category: "B2B website",
      industry: "manufacturing",
      sector: "packaging",
      clip: "palette",
      accent: "pink",
      problem: "A cosmetic-packaging manufacturer needed to showcase its range to beauty brands.",
      solution: "A refined WordPress site — 'The sculpture of scent' — with product families and a concept-to-delivery story.",
      highlights: ["Custom studio theme + plugin", "Concept-to-delivery journey"],
      stack: ["WordPress", "PHP", "Custom theme & plugin"],
      liveUrl: "https://tzgcpackaging.com", // moved from its IP server (checked 7 Dec 2026)
    },
    {
      slug: "zhenyang-electric",
      title: "ZhenYang Electric",
      tagline: "Grid-safety hardware catalogue",
      category: "B2B website",
      industry: "manufacturing",
      sector: "electrical",
      clip: "plug",
      accent: "sky",
      problem: "An electrical-safety manufacturer needed buyers to find and request the right products fast.",
      solution: "An animated B2B catalogue with product cards, capabilities and quote requests.",
      highlights: ["Animated, premium B2B design", "Product catalogue with quote flow"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://zhenyang-electric.vercel.app",
    },
    {
      slug: "evonet",
      title: "Evonet",
      tagline: "Fintech homepage redesign concept",
      category: "Creative frontend",
      industry: "finance",
      sector: "fintech",
      clip: "bolt",
      accent: "lilac",
      problem: "A payments company's homepage didn't feel as modern as the product behind it.",
      solution: "An original, responsive homepage concept in the interaction language of premium fintech brands.",
      highlights: ["Dark, premium visual system", "Interactive product moments"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://evonet.vercel.app",
    },
    {
      slug: "hymel-electric",
      title: "Hymel Electric",
      tagline: "Premium website for an electrical brand",
      category: "Brand website",
      industry: "manufacturing",
      sector: "electrical",
      clip: "plug",
      accent: "mint",
      problem: "An electrical manufacturer needed a modern, trustworthy web presence.",
      solution: "A clean, fast, responsive marketing site.",
      highlights: ["Responsive across devices", "Lightweight and fast"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://hymel-electric.vercel.app",
      repoUrl: "https://github.com/rohanboy17/hymel-electric",
    },
    {
      slug: "verita-smsf-audit",
      title: "Verita SMSF Audit",
      tagline: "Concept site for an Australian SMSF audit practice",
      category: "Next.js website",
      industry: "finance",
      sector: "accounting",
      clip: "shield",
      accent: "sky",
      problem: "An Australian SMSF audit practice needed accountants to trust it quickly and request a quote without friction.",
      solution: "A nine-page responsive concept with a conversion-led quote flow, plus a matching custom Gutenberg block theme and quote-form plugin for WordPress.",
      highlights: ["Nine routes with a quote funnel", "Matching WordPress block theme + plugin"],
      stack: ["Next.js", "React", "TypeScript", "Motion", "WordPress"],
      liveUrl: "https://verita-smsf-audit.vercel.app",
    },
    {
      slug: "marento-home",
      title: "Marento Home",
      tagline: "Shopify storefront for home textiles",
      category: "Shopify",
      industry: "retail",
      sector: "home",
      clip: "bags",
      accent: "butter",
      problem: "A home-textiles brand wanted a calm, premium store that sells bedding by mood.",
      solution: "A Shopify storefront with editorial merchandising and a clean shopping flow.",
      highlights: ["Editorial merchandising", "Clean, premium shopping flow"],
      stack: ["Shopify", "Liquid", "JavaScript"],
      liveUrl: "https://marento-home.com",
    },
    {
      slug: "petfu",
      title: "Petfu Shopify Store",
      tagline: "Premium Shopify OS 2.0 storefront",
      category: "Shopify",
      industry: "retail",
      sector: "pets",
      clip: "dog",
      accent: "pink",
      problem: "A pet brand wanted a premium storefront that still lets the team edit everything in Shopify.",
      solution: "Custom OS 2.0 theme sections in Liquid plus an interactive Next.js design demo.",
      highlights: ["Editable OS 2.0 sections", "Interactive design prototype"],
      stack: ["Shopify", "Liquid", "Next.js"],
      liveUrl: "https://petfu-shopify.vercel.app",
    },
    {
      slug: "heyu-international",
      title: "HeYu International",
      tagline: "Pharmaceutical glass-packaging manufacturer site",
      category: "B2B website",
      industry: "manufacturing",
      sector: "packaging",
      keywords: ["pharmaceutical glass", "vials", "ampoules", "prefilled syringes", "medical bottles"],
      clip: "health",
      accent: "sky",
      problem: "A maker of vials, ampoules, cartridges and prefilled syringes needed a fast, multilingual catalogue that pharma buyers could browse by category.",
      solution:
        "A custom WordPress theme with its own Elementor widgets, a three-level product catalogue, eight languages and a quote form the client edits without code.",
      highlights: ["PageSpeed 99 on mobile and desktop", "8 languages and a 3-level product catalogue"],
      stack: ["WordPress", "Custom theme", "Elementor", "PHP", "JavaScript"],
      liveUrl: "https://heyuinternational.com",
    },
    {
      slug: "euro-agro-fertilizers",
      title: "Euro Agro Fertilizers",
      tagline: "B2B WooCommerce for a Dutch fertilizer supplier",
      category: "WordPress / WooCommerce",
      industry: "agriculture-food",
      sector: "agri",
      clip: "globe",
      accent: "mint",
      problem: "A Netherlands-based supplier needed to sell fertilizer worldwide to business buyers.",
      solution: "Built the store plus a custom plugin for B2B checkout, worldwide freight estimates and editable page content.",
      highlights: ["Custom 'Commerce Suite' plugin", "Worldwide freight estimates"],
      stack: ["WordPress", "WooCommerce", "PHP", "Elementor"],
      liveUrl: "https://euroagrofertilizers.com",
    },
    {
      slug: "furui-machinery",
      title: "Furui Machinery",
      tagline: "Equipment catalogue for a machinery exporter",
      category: "B2B website",
      industry: "manufacturing",
      sector: "machinery",
      clip: "factory",
      accent: "sky",
      problem: "A forklift and construction-equipment maker needed to present its range to international buyers.",
      solution: "A lightweight multi-page site with product ranges, applications and quote requests.",
      highlights: ["Clear product range navigation", "Quote-focused journeys"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://furui-machinery.vercel.app",
    },
    {
      slug: "asset-care",
      title: "Asset Care",
      tagline: "Marketing site for housing-society management software",
      category: "Next.js website",
      industry: "construction-property",
      sector: "property-management",
      clip: "gear",
      accent: "mint",
      problem: "A society-management product had to explain maintenance, billing, notices and registers to committees in plain language.",
      solution: "A fast two-page product site with an interactive demo-workspace hero, module map and mobile-ready walkthrough, with server-render checks.",
      highlights: ["Product demo workspace in the hero", "Automated route checks"],
      stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      liveUrl: "https://houshing-asset-care.vercel.app",
    },
    {
      slug: "pushkey",
      title: "Pushkey Corporate",
      tagline: "Custom WordPress block theme for a construction & export firm",
      category: "WordPress",
      industry: "construction-property",
      sector: "construction",
      clip: "tools",
      accent: "butter",
      problem: "A construction, trading and export company wanted an editorial site it could edit itself.",
      solution: "A lightweight custom WordPress block theme, plus a Next.js version of the same design.",
      highlights: ["Custom block theme", "Editable by the client in WordPress"],
      stack: ["WordPress", "Block theme", "PHP", "Next.js"],
      liveUrl: "https://pushkey-corporate-website.vercel.app",
    },
    {
      slug: "forge-container-commerce",
      title: "Forge Container Commerce",
      tagline: "Custom container store with buy and quote workflows",
      category: "E-commerce platform",
      industry: "logistics",
      sector: "containers",
      clip: "package",
      accent: "peach",
      problem: "Containers are sold three ways — buy now, request a quote, or both — and off-the-shelf themes couldn't handle it.",
      solution:
        "A custom Next.js storefront on Neon Postgres with buy, quote-only and hybrid products, accounts, quotes and live chat, plus a matching WordPress theme and plugin kept as an alternative.",
      highlights: ["Buy / quote / hybrid sale modes", "Lighthouse 97–99 performance and 100 SEO on mobile", "Native live chat and tracked quotations"],
      stack: ["Next.js", "React", "Neon PostgreSQL", "Stripe", "WordPress", "WooCommerce"],
      liveUrl: "https://forge-container-commerce.vercel.app",
    },
    {
      slug: "jetseasyy",
      title: "Jetseasyy",
      tagline: "Private-jet charter booking platform",
      category: "Full-stack web app",
      industry: "travel-hospitality",
      sector: "aviation",
      clip: "rocket",
      accent: "sky",
      problem: "A private-aviation startup wanted a full charter-booking experience modelled on an established industry site, live under its own brand.",
      solution: "Rebuilt the reference platform from scratch: one-way, round-trip and multi-city search over 71,000+ airports, server-calculated quotes, accounts and an admin desk, then moved it onto WordPress for launch.",
      highlights: ["Multi-city search across 71,000+ airports", "Quote requests, accounts and admin desk"],
      stack: ["PHP 8.3", "SQLite", "JavaScript", "WordPress"],
      liveUrl: "https://jetseasyy.com",
    },
    {
      slug: "novacable",
      title: "NovaCable",
      tagline: "Bilingual site for an automotive wiring-harness manufacturer",
      category: "B2B website",
      industry: "manufacturing",
      sector: "auto-parts",
      keywords: ["wiring harness", "OBD2 cables", "J1939", "diagnostic cables", "OEM", "ODM"],
      clip: "plug",
      accent: "peach",
      problem: "A Chinese maker of diagnostic cables and wiring harnesses needed to win OEM and ODM buyers in English and Chinese.",
      solution:
        "A custom WordPress theme with English and Chinese homepages built from native blocks, a migrated product catalogue in the correct category order, and a custom-cable enquiry form.",
      highlights: ["English and Chinese homepages the client edits in WordPress", "Full product-catalogue migration"],
      stack: ["WordPress", "Custom theme", "Block editor", "PHP"],
      // The IP server went offline; this is the manufacturer's own site (WS Cable, checked 7 Dec 2026).
      liveUrl: "https://ws-cable.com",
    },
    {
      slug: "hashtag-tourism",
      title: "Hashtag Tourism",
      tagline: "Travel-agency website for a Dubai tour operator",
      category: "Brand website",
      industry: "travel-hospitality",
      sector: "travel-agencies",
      clip: "globe",
      accent: "sky",
      problem: "A Dubai travel company's site was a single UAE campaign page, so it didn't present its full service: tours, visas, transport and events.",
      solution: "Redesigned it as a full travel-agency site with tour packages, trip planning and quote-based booking, after a written audit and redesign plan.",
      highlights: ["Tour packages with quote-based booking", "Audit and redesign plan before the build"],
      stack: ["WordPress", "Elementor", "WooCommerce", "PHP"],
      // The redesign preview at hashtagme.tourxplore.com went offline (checked 5 Dec 2026); this is the
      // business's current live site.
      liveUrl: "https://hashtagworldtourism.com",
    },
    {
      slug: "tbd-drone",
      title: "TBD Drone Controllers",
      tagline: "WooCommerce store for an FPV radio-controller brand",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "electronics",
      clip: "game",
      accent: "lilac",
      problem: "An FPV hardware brand needed product pages that make a technical radio controller feel premium and easy to buy.",
      solution: "A WooCommerce store with product storytelling, shell-colour options, specification highlights and consistent typography across every screen size.",
      highlights: ["Variant options with spec highlights", "Typography unified across laptop and desktop screens"],
      stack: ["WordPress", "WooCommerce", "PHP", "CSS"],
      liveUrl: "https://tbdrc.com",
    },
    {
      slug: "herzite",
      title: "Herzite Atelier",
      tagline: "Custom-bracelet jewelry store",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "jewelry",
      clip: "sparkles",
      accent: "lilac",
      problem: "A jewelry brand wanted customers to design their own meaningful bracelets, not just buy stock pieces.",
      solution: "A WooCommerce store with a 'design a bracelet' builder and a customer-creations showcase.",
      highlights: ["Custom bracelet builder", "Customer-creations gallery"],
      stack: ["WordPress", "WooCommerce", "PHP"],
      liveUrl: "https://herzite.com", // moved from its IP server (checked 7 Dec 2026)
    },
    {
      slug: "topfeel",
      title: "Topfeel Packaging",
      tagline: "Total packaging solution provider",
      category: "B2B website",
      industry: "manufacturing",
      sector: "packaging",
      clip: "package",
      accent: "peach",
      problem: "A packaging supplier needed a B2B site that turns manufacturers into quote requests.",
      solution: "A WordPress site with product categories, a quote flow and a custom core plugin.",
      highlights: ["Quote-focused B2B flow", "Custom theme + core plugin"],
      stack: ["WordPress", "PHP", "Custom theme & plugin"],
      liveUrl: "http://43.131.42.127", // live server (IP only)
    },
    {
      slug: "newco",
      title: "NEWCO",
      tagline: "B2B site for an engineered-textiles manufacturer",
      category: "B2B website",
      industry: "manufacturing",
      sector: "textiles",
      clip: "factory",
      accent: "sky",
      problem: "A Calgary-based maker of mesh belts and filter cloths needed industrial buyers to find the right fabric and send a qualified enquiry.",
      solution: "A WordPress + Elementor site with a filterable product catalogue, a fixed product-page structure (features, specs, custom solutions, FAQ, quote) and a built-in inquiry form.",
      highlights: ["Search-to-reveal product catalogue", "Consistent technical product pages with quote CTA"],
      stack: ["WordPress", "Elementor Pro", "PHP"],
      liveUrl: "https://newcoet.com", // moved from its IP server (checked 7 Dec 2026)
    },
    {
      slug: "global-wine-bottles",
      title: "Global Wine Bottles",
      tagline: "WooCommerce redesign for a packaging supplier",
      category: "WordPress / WooCommerce",
      industry: "manufacturing",
      sector: "packaging",
      clip: "party",
      accent: "mint",
      problem: "A glass-packaging supplier's store was hard to browse and broke on mobile.",
      solution: "Redesigned the catalogue experience with custom category JavaScript and a WooCommerce functions add-on.",
      highlights: ["Custom category browsing", "Mobile fixes across the site"],
      stack: ["WordPress", "WooCommerce", "PHP", "JavaScript"],
      liveUrl: "https://globalwinebottles.com",
    },
    {
      slug: "nicki-gunshop",
      title: "Nicki Gun Shop",
      tagline: "WooCommerce redesign for a licensed US firearms retailer",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "outdoor",
      clip: "target",
      accent: "butter",
      problem: "A licensed retailer's store looked dated and hard to shop on mobile, but its search rankings had to survive the redesign.",
      solution: "Redesigned the WooCommerce storefront, catalogue and checkout for mobile, after capturing an SEO baseline so every URL, title and structured-data block was kept.",
      highlights: ["SEO-safe redesign from a captured baseline", "Mobile-first shop and checkout"],
      stack: ["WordPress", "WooCommerce", "Elementor", "PHP"],
      liveUrl: "https://kadfirearms.com",
    },
    {
      slug: "freeearnhub",
      title: "FreeEarnHub",
      tagline: "Role-based micro-task marketplace with real payments",
      category: "Full-stack SaaS",
      industry: "technology",
      sector: "gig",
      clip: "money",
      accent: "lilac",
      problem:
        "Businesses needed a way to pay many people for small online tasks, with trustworthy payouts and a clear audit trail.",
      solution:
        "Built a marketplace with separate User, Business and Admin flows, a double-entry style wallet ledger and Razorpay-funded business wallets verified on the server.",
      highlights: [
        "Razorpay checkout with server-side signature checks and an idempotent webhook backup",
        "Atomic wallet credits with a ledger entry for every money movement",
        "Submissions, reviews, withdrawals and a treasury view for admins",
      ],
      stack: ["Next.js", "TypeScript", "NextAuth", "Prisma", "PostgreSQL (Neon)", "Razorpay", "Cloudinary"],
      liveUrl: "https://startup-platform-eight.vercel.app",
      caseStudy: {
        role: "Solo full-stack developer — design, backend, payments and deployment",
        timeline: "2026",
        sections: [
          {
            heading: "The challenge",
            body: "Money moves in three directions — businesses fund wallets, workers earn per task, and admins approve withdrawals. Every step had to be correct even if a browser closed mid-payment.",
          },
          {
            heading: "What I built",
            body: "A Next.js App Router app with NextAuth sessions and role-based routing. Prisma models the wallets, ledger, tasks, submissions and payment orders on Neon PostgreSQL. Funding goes through Razorpay: the server creates the order, verifies the signature, and a webhook settles any payment the client missed — safely, because settlement is idempotent.",
          },
          {
            heading: "Result",
            body: "A production-ready payments flow with an auditable ledger, live on Vercel.",
          },
        ],
      },
    },
    {
      slug: "truckmate-parts",
      title: "TruckMate Parts",
      tagline: "Truck-parts storefront + native WordPress theme",
      category: "E-commerce frontend",
      industry: "manufacturing",
      sector: "auto-parts",
      clip: "truck",
      accent: "butter",
      problem: "A truck-parts seller's buyers search by SKU, OEM number and vehicle, which a generic shop layout handles badly.",
      solution: "A storefront with instant part-number search, a year/make/model selector and a cart drawer, shipped as a static build and as a WordPress theme.",
      highlights: ["SKU / MPN / OEM search + vehicle fit selector", "Installable WordPress theme with editable products"],
      stack: ["HTML", "CSS", "JavaScript", "WordPress", "PHP"],
      liveUrl: "https://truck-mate-kappa.vercel.app",
    },
    {
      slug: "ripples-jewelry",
      title: "Ripples Jewelry",
      tagline: "Keepsake jewelry Shopify store",
      category: "Shopify",
      industry: "retail",
      sector: "jewelry",
      clip: "star",
      accent: "butter",
      problem: "A jewelry brand wanted its store to feel like meaningful, personal keepsakes — not a generic catalogue.",
      solution: "An editorial Shopify store with a full catalogue and a warm, premium brand feel.",
      highlights: ["Editorial product storytelling", "Full catalogue"],
      stack: ["Shopify", "Liquid", "JavaScript"],
      liveUrl: "https://ripplesjewelry.com",
    },
    {
      slug: "neuron",
      title: "NEURON Clinic",
      tagline: "Neuro-psychiatry clinic website",
      category: "WordPress",
      industry: "healthcare",
      sector: "clinics",
      clip: "brain",
      accent: "sky",
      problem: "A Kolkata neuro-psychiatry practice needed a calm, trustworthy site that explains complex care.",
      solution: "A custom WordPress theme with conditions, therapies, FAQs and appointment calls to action.",
      highlights: ["Custom WordPress theme", "Live for Dr. Bhaskar Mukherjee"],
      stack: ["WordPress", "PHP", "Custom theme"],
      liveUrl: "https://doctorbhaskarmukherjee.com",
    },
    {
      slug: "game-arena",
      title: "GameArena",
      tagline: "Skill-based eSports tournament platform",
      category: "Full-stack web app",
      industry: "technology",
      sector: "gaming",
      clip: "game",
      accent: "lilac",
      problem: "Online tournaments are easy to cheat in: players can submit fake results and claim prizes.",
      solution: "A three-step verification workflow — player submits, manager reviews, admin approves — before winnings reach a wallet.",
      highlights: ["User → Manager → Admin anti-cheat approval", "Wallet with UPI deposits, withdrawals and referrals"],
      stack: ["Next.js", "TypeScript", "Firebase", "Firestore", "Tailwind CSS", "shadcn/ui"],
      liveUrl: "https://game-arena-amber.vercel.app",
      repoUrl: "https://github.com/rohanboy17/game-arena",
    },
    {
      slug: "book-spa",
      title: "Book Spa",
      tagline: "Spa directory and lead-generation platform for India",
      category: "WordPress",
      industry: "healthcare",
      sector: "spa",
      clip: "health",
      accent: "pink",
      problem: "A spa directory needed visitors to find genuine spas near them fast, and spa owners to sign up, get listed and advertise.",
      solution: "A WordPress listing platform with city search, featured listings, paid ad placements, business registration and a lead-generation flow for spa owners.",
      highlights: ["City-based spa search, with SEO on every listing", "Free and premium listings, ad placements and business sign-up"],
      stack: ["WordPress", "WooCommerce", "Elementor", "PHP"],
      liveUrl: "https://book-spa.com",
    },
    {
      slug: "fresh-vending-machines",
      title: "Fresh Vending Machines",
      tagline: "WooCommerce store for new and refurbished vending machines",
      category: "WordPress / WooCommerce",
      industry: "manufacturing",
      sector: "machinery",
      keywords: ["vending machines", "refurbished vending machines", "snack machines", "drink machines"],
      clip: "cart",
      accent: "pink",
      problem: "A US vending-machine seller needed operators to compare new, used and refurbished machines and order them online.",
      solution:
        "A WooCommerce store on a custom Hello Elementor child theme, organised by machine type, condition and parts, with a clean checkout and verified customer reviews.",
      highlights: ["Shop by machine type, condition and parts", "Custom child theme with a streamlined checkout"],
      stack: ["WordPress", "WooCommerce", "Elementor Pro", "PHP", "CSS"],
      liveUrl: "https://freshvendingmachines.com",
    },
    {
      slug: "vzyble",
      title: "VZYBLE",
      tagline: "Website for an AI SEO agency in Kolkata",
      category: "WordPress",
      industry: "technology",
      sector: "marketing",
      keywords: ["seo agency", "digital marketing agency", "kolkata"],
      clip: "chart",
      accent: "lilac",
      problem: "A Kolkata AI SEO agency needed a site that turns visitors into leads and shows proof of results.",
      solution:
        "A WordPress agency site with service pages, case studies, an instant cost-estimate form and WhatsApp chat, plus ongoing branding updates and server care.",
      highlights: ["Instant cost-estimate form", "Case studies and WhatsApp lead capture"],
      stack: ["WordPress", "PHP", "Live Composer", "cPanel"],
      liveUrl: "https://vzyble.com",
    },
    {
      slug: "freightwave-global",
      title: "Freightwave Global",
      tagline: "Freight company site with shipment tracking",
      category: "WordPress",
      industry: "logistics",
      sector: "freight",
      keywords: ["shipment tracking", "air freight", "ocean cargo", "road freight"],
      clip: "truck",
      accent: "mint",
      problem: "A freight forwarder needed customers to track shipments, request quotes and trust the company at a glance.",
      solution:
        "A WordPress site for road, air, ocean and rail freight, with live shipment tracking, a quick-quote form, a testimonial slider and custom plugins that keep live chat working on phones.",
      highlights: ["Live shipment tracking", "Custom live-chat and migration-cleanup plugins"],
      stack: ["WordPress", "Elementor Pro", "WooCommerce", "WPCargo", "PHP"],
      liveUrl: "https://freightwaveglobal.com",
    },
    {
      slug: "hype-associates",
      title: "Hype Associates",
      tagline: "Bilingual portfolio site for an interior-design studio",
      category: "WordPress",
      industry: "construction-property",
      sector: "interiors",
      clip: "palette",
      accent: "peach",
      problem: "An interior-design studio wanted its projects to speak for themselves, in English and Chinese.",
      solution: "An image-led WordPress + Elementor site with an always-running project carousel and refined typography, polished through ten rounds of client feedback.",
      highlights: ["English / Chinese language switch", "Image-first project showcase"],
      stack: ["WordPress", "Elementor", "PHP", "CSS"],
      liveUrl: "https://hypeassociates.cn", // moved from its IP server (checked 7 Dec 2026)
    },
    {
      slug: "xinke-tea",
      title: "Xinke Tea",
      tagline: "B2B website for a Chinese tea supplier",
      category: "B2B website",
      industry: "agriculture-food",
      sector: "tea",
      clip: "coffee",
      accent: "mint",
      problem: "A Shenzhen tea exporter needed overseas brands and importers to trust its quality and request private-label quotes.",
      solution: "A WordPress B2B site with a tea catalogue, private-label and quality-control pages, detailed product specs and quote CTAs throughout.",
      highlights: ["Private-label (OEM) service pages", "Product specs for every tea"],
      stack: ["WordPress", "WooCommerce", "PHP", "CSS"],
      liveUrl: "https://xinketea.com",
    },
    {
      slug: "llanolife",
      title: "LlanoLife",
      tagline: "Smart-tech & gadgets Shopify store",
      category: "Shopify",
      industry: "retail",
      sector: "electronics",
      clip: "phone",
      accent: "sky",
      problem: "A consumer-tech brand needed a premium, dark storefront that makes gadgets feel desirable.",
      solution: "A custom Shopify store — 'Smart tech, easy life' — with curated collections and a clean buying flow.",
      highlights: ["Premium dark storefront", "Editable in Shopify"],
      stack: ["Shopify", "Liquid", "JavaScript"],
      liveUrl: "https://llanolife.com",
    },
    {
      slug: "aravali-institute",
      title: "Aravali Institute",
      tagline: "Admissions site for a fast-track PGDM institute",
      category: "Brand website",
      industry: "education-media",
      sector: "colleges",
      clip: "grad",
      accent: "sky",
      problem: "A Bangalore institute had to explain its Learn & Earn PGDM to working learners and turn visits into applications.",
      solution: "A React site that walks through the programme step by step, with courses, faculty, centres, placements and apply/brochure calls to action.",
      highlights: ["Step-by-step career-journey section", "Apply and brochure CTAs on every page"],
      stack: ["React", "Vite", "JavaScript", "CSS"],
      liveUrl: "https://training-institute-frontend.vercel.app",
      repoUrl: "https://github.com/rohanboy17/training-institute-frontend",
    },
    {
      slug: "the-kolkata-news",
      title: "The Kolkata News",
      tagline: "Digital news portal for Kolkata",
      category: "WordPress",
      industry: "education-media",
      sector: "news",
      clip: "globe",
      accent: "pink",
      problem: "A local newsroom needed a fast site for breaking news, stories and reader tips.",
      solution: "A WordPress news portal with story feeds, community sections and an enquiry form.",
      highlights: ["Breaking-news layout", "Launching soon"],
      stack: ["WordPress", "Elementor", "PHP"],
    },
    {
      slug: "cockroach-jobs",
      title: "Freelancewfh",
      tagline: "Fixed & freelance job board for Gen Z",
      category: "WordPress",
      industry: "jobs-hr",
      sector: "job-boards",
      keywords: ["cockroach jobs", "freelance jobs", "remote jobs", "jobs india"],
      clip: "bulb",
      accent: "peach",
      problem: "A hiring startup needed a job board where businesses post vacancies and applicants respond with text, images and video.",
      solution:
        "Built a custom job-board core plugin and brand plugin on a job-portal child theme, with employer and job-seeker flows for local, remote, internship and freelance roles across India.",
      highlights: ["Custom job-board plugin", "Employer and job-seeker dashboards"],
      stack: ["WordPress", "PHP", "Custom plugin"],
      // Launched as Cockroach Jobs (cockroachjobs.in); the slug stays so existing links keep working.
      liveUrl: "https://freelancewfh.com",
    },
    {
      slug: "wowei-lighting",
      title: "Wowei Lighting",
      tagline: "LED lighting manufacturer store",
      category: "WordPress / WooCommerce",
      industry: "manufacturing",
      sector: "lighting",
      clip: "bulb",
      accent: "butter",
      problem: "A Chinese LED-lighting manufacturer needed to present smart bulbs and fixtures to global buyers.",
      solution: "A WooCommerce catalogue with product ranges, smart-lighting highlights and a company news section.",
      highlights: ["Smart-lighting product catalogue", "Global-buyer focused"],
      stack: ["WordPress", "WooCommerce", "PHP"],
      liveUrl: "https://wowlight.com.cn",
    },
    {
      slug: "yunpei",
      title: "Yunpei",
      tagline: "Manufacturer site for instant hot-water dispensers",
      category: "B2B website",
      industry: "manufacturing",
      sector: "appliances",
      clip: "plug",
      accent: "peach",
      problem: "A Zhongshan appliance maker needed a brand-coloured site that wins overseas distributors and OEM/ODM partners.",
      solution: "A WordPress + Elementor site in the brand's blue and orange, with product pages modelled on an industry reference, an OEM/ODM service page and a direct inquiry flow.",
      highlights: ["OEM/ODM service page", "Product pages matched to an industry reference"],
      stack: ["WordPress", "Elementor", "PHP"],
      liveUrl: "https://zsyunpei.com",
    },
    {
      slug: "organisedesk",
      title: "OrganiseDesk",
      tagline: "Android helpdesk app with a PHP ticket portal",
      category: "Mobile + full-stack",
      industry: "technology",
      sector: "support",
      clip: "briefcase",
      accent: "sky",
      problem: "A support team needed to raise and track tickets on the move, backed by a web portal and API.",
      solution:
        "Built an Expo (React Native) Android app plus a matching PHP ticket portal and API, with staff roles, notifications and a Google Play release.",
      highlights: [
        "Expo Android app with push notifications and file sharing",
        "PHP portal + API with staff roles and canned responses",
        "Published to Google Play",
      ],
      stack: ["React Native", "Expo", "TypeScript", "PHP", "MySQL"],
      liveUrl: "https://organisedesk.ink",
    },
    {
      slug: "star-jewelry",
      title: "Star Jewelry",
      tagline: "Shopify store for a fashion-jewelry brand",
      category: "Shopify",
      industry: "retail",
      sector: "jewelry",
      clip: "star",
      accent: "pink",
      problem: "A jewelry brand selling worldwide needed product titles, collections and pages tuned to match the polished stores it competes with.",
      solution: "Customised the Shopify theme across the homepage, collections and product pages, with typography and layout refined to the client's reference store.",
      highlights: ["Collection and product-page refinements", "Worldwide shipping, multi-currency storefront"],
      stack: ["Shopify", "Liquid", "CSS"],
      liveUrl: "https://starjewelry.store",
      // Rohan's ISP filter blocks this domain, so `record:demos` can't capture it locally.
      // The poster is an external screenshot; an empty video keeps a blocked-page recording out.
      poster: "/projects/star-jewelry-shot.jpg",
      video: "",
    },
    {
      slug: "van-shi-furniture",
      title: "Van Shi Furniture",
      tagline: "Luxury furniture showroom site",
      category: "WordPress",
      industry: "construction-property",
      sector: "interiors",
      clip: "star",
      accent: "peach",
      problem: "A furniture showroom wanted its website to feel as premium as its pieces.",
      solution: "A dark, editorial WordPress build, exported as a static client preview.",
      highlights: ["Editorial dark design", "Static preview for client review"],
      stack: ["WordPress", "PHP", "Static export"],
      liveUrl: "https://van-shi-furniture-client-preview.vercel.app",
      // The recorder captures a dark intro screen; this shot is taken below the hero video.
      poster: "/projects/van-shi-furniture-shot.jpg",
    },
    {
      slug: "rockstone-luxe",
      title: "Rockstone Luxe",
      tagline: "Luxury stone & surfaces store",
      category: "WordPress / WooCommerce",
      industry: "construction-property",
      sector: "building-materials",
      clip: "package",
      accent: "mint",
      problem: "A premium building-materials supplier needed an elegant store for luxury stone and surfaces.",
      solution: "A custom 'Rockstone Luxe' WooCommerce theme with a refined catalogue and product detail.",
      highlights: ["Custom WooCommerce theme", "Premium catalogue"],
      stack: ["WordPress", "WooCommerce", "PHP"],
      // The live server (http://43.131.45.150) was unreachable on 7 Nov 2026. Restore liveUrl and
      // run `npm run record:demos -- rockstone-luxe` once it's back up.
      mediaLabel: "Client server · temporarily offline",
    },
    {
      slug: "rupashi-enterprise",
      title: "Rupashi Enterprise",
      tagline: "B2B website for a Kolkata poultry supplier",
      category: "Full-stack website",
      industry: "agriculture-food",
      sector: "meat",
      clip: "briefcase",
      accent: "sky",
      problem: "A B2B meat and poultry supplier needed a dynamic website its team could keep up to date.",
      solution: "Built the full stack — React front end with Express and PHP on the back — and handled deployment end to end.",
      highlights: ["Dynamic, data-driven pages", "Deployed and maintained in production"],
      stack: ["React", "Express", "PHP", "Hostinger"],
      liveUrl: "https://rupashienterprise.vercel.app",
    },
    {
      slug: "helpinghands-ngo",
      title: "HelpingHands NGO",
      tagline: "Education & community-support NGO website",
      category: "Brand website",
      industry: "education-media",
      sector: "ngo",
      clip: "wave",
      accent: "peach",
      problem: "A non-profit needed a clear, trustworthy site to present its causes and programmes and bring in donors and volunteers.",
      solution: "A responsive React site organised around causes, programmes and news, with a donate call to action throughout.",
      highlights: ["Cause and programme sections", "Donate CTA throughout"],
      stack: ["React", "Vite", "JavaScript", "CSS"],
      liveUrl: "https://ngo-website2.vercel.app",
      repoUrl: "https://github.com/rohanboy17/ngo-website2",
    },
    {
      slug: "nour-skin",
      title: "Leki Skincare",
      tagline: "Curated Eucerin skincare store (Morocco)",
      category: "Shopify",
      industry: "retail",
      sector: "beauty",
      clip: "palette",
      accent: "pink",
      problem: "A Moroccan skincare retailer needed a trustworthy store with local pricing in MAD.",
      solution: "A clean Shopify store — 'The skin edit' — with a curated catalogue, sale pricing and localisation.",
      highlights: ["Localised pricing (MAD)", "Curated product edit"],
      stack: ["Shopify", "Liquid"],
      liveUrl: "https://leki-maroc.com",
    },
    {
      slug: "ufixpro",
      title: "Ufixpro",
      tagline: "WooCommerce catalogue for a phone repair-parts supplier",
      category: "WordPress / WooCommerce",
      industry: "retail",
      sector: "electronics",
      clip: "phone",
      accent: "pink",
      problem: "A repair-parts supplier with thousands of SKUs needed buyers to find the right screen, battery or flex cable fast and get in touch.",
      solution: "A WooCommerce showcase store with a custom child-theme design layer, deep category navigation, enquiry-led product pages and a bulk product-import workflow.",
      highlights: ["Custom child-theme polish layer", "CSV bulk import with SKU-based images"],
      stack: ["WordPress", "WooCommerce", "Elementor", "PHP", "CSS"],
      liveUrl: "https://ufixpro.com",
    },
    {
      slug: "eco-mart",
      title: "Eco-Mart",
      tagline: "Responsive e-commerce storefront from a Figma design",
      category: "E-commerce frontend",
      industry: "retail",
      sector: "marketplaces",
      clip: "cart",
      accent: "mint",
      problem: "A hiring assignment: turn a full e-commerce homepage design from Figma into a responsive, working front end.",
      solution: "A React + Bootstrap 5 build with flash-sale countdowns, category browsing and product grids, faithful to the design at every breakpoint.",
      highlights: ["Live flash-sale countdown", "Matches the design across breakpoints"],
      stack: ["React", "Vite", "Bootstrap 5", "CSS"],
      liveUrl: "https://eco-mart-storefront.vercel.app",
    },
    {
      slug: "kotak-amibroker-bridge",
      title: "Kotak Neo–AmiBroker Bridge",
      tagline: "Real-time market-data bridge for traders",
      category: "Trading software",
      industry: "finance",
      sector: "trading",
      clip: "chart",
      accent: "mint",
      problem: "A trader wanted live one-minute candles from the Kotak Neo API inside AmiBroker, which has no native connector.",
      solution: "A Windows service in Python that builds minute bars from the Kotak feed, plus a C++ x86 AmiBroker data plugin that talks to it over a versioned named-pipe protocol.",
      highlights: ["Python service + C++ AmiBroker plugin", "Installer, diagnostics and client onboarding scripts"],
      stack: ["Python", "C++", "Windows services", "Named pipes", "Kotak Neo API"],
      mediaLabel: "Windows desktop software",
    },
    {
      slug: "instagram-influencer-automation",
      title: "Influencer Discovery Automation",
      tagline: "n8n workflow that finds Instagram influencers by hashtag",
      category: "Automation",
      industry: "technology",
      sector: "marketing",
      clip: "bolt",
      accent: "pink",
      problem: "A marketing team spent hours finding and vetting Instagram influencers by hand.",
      solution: "An n8n workflow that runs Apify on a hashtag, cleans the data, keeps profiles above 10K followers, optionally categorises them with OpenAI, and uploads an Excel file to Google Drive.",
      highlights: ["Hashtag → filtered influencer list", "AI categorisation and Drive / Sheets export"],
      stack: ["n8n", "Apify", "OpenAI", "Google Drive", "Google Sheets"],
      mediaLabel: "n8n automation workflow",
    },
    {
      slug: "whoop-uae-replica",
      title: "WHOOP UAE Membership",
      tagline: "Replica of WHOOP's UAE membership page",
      category: "UI replica",
      industry: "healthcare",
      sector: "fitness",
      clip: "health",
      accent: "peach",
      problem: "Practice brief: rebuild a reference membership page with its plan comparison, carousels and hero video, without copying its code.",
      solution: "Independently written HTML, CSS and JavaScript, including mobile plan selectors that make the comparison table usable on phones.",
      highlights: ["Plan comparison with mobile selectors", "Hero video, carousels and reveal motion"],
      stack: ["HTML", "Bootstrap 5", "CSS", "JavaScript"],
      liveUrl: "https://whoop-uae-replica.vercel.app",
    },
    {
      slug: "aestetika-replica",
      title: "Aestetika",
      tagline: "Replica of the Aestetika aesthetic-clinic theme",
      category: "UI replica",
      industry: "healthcare",
      sector: "clinics",
      clip: "sparkles",
      accent: "pink",
      problem: "Practice brief: rebuild Bold Themes' Aestetika clinic demo as a fast, dependency-free static site.",
      solution: "A hand-written HTML/CSS/JS build with self-hosted fonts, an SVG icon sprite, structured data and fully responsive layouts.",
      highlights: ["No framework, no build step", "Self-hosted fonts + SVG sprite"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://aestetika-replica.vercel.app",
    },
    {
      slug: "filmyquotes-replica",
      title: "FilmyQuotes",
      tagline: "PHP rebuild of a Bollywood dialogues and lyrics site",
      category: "UI replica",
      industry: "education-media",
      sector: "news",
      clip: "game",
      accent: "butter",
      problem: "Practice brief: rebuild FilmyQuotes, a large Hindi film dialogue and lyrics directory, in plain PHP with its layout and navigation intact.",
      solution: "A server-rendered PHP build with movie, star and song directories, search, quizzes, light and dark themes, and a mobile drawer.",
      highlights: ["Movies by year and A–Z, stars by role, song pages", "Search, quizzes and dark mode"],
      stack: ["PHP", "Bootstrap", "JavaScript"],
      liveUrl: "https://filmyquotes-php.vercel.app",
    },
    {
      slug: "novaedge-replica",
      title: "Novaedge",
      tagline: "Replica of the Ewebot SEO-agency WordPress theme",
      category: "UI replica",
      industry: "technology",
      sector: "agencies",
      clip: "chart",
      accent: "sky",
      problem: "Practice brief: rebuild the Ewebot theme's long, feature-heavy landing page as a standalone front end.",
      solution: "A static rebuild of the theme showcase (demos, features and inner pages), prepared for deployment on Vercel.",
      highlights: ["Long-form theme landing page", "Static, deploy-ready pages"],
      stack: ["HTML", "CSS", "JavaScript", "PHP"],
      liveUrl: "https://clone2-jade-zeta.vercel.app",
      repoUrl: "https://github.com/rohanboy17/clone2",
    },
    {
      slug: "novaforge-replica",
      title: "NovaForge",
      tagline: "Replica of W3CMS's Plexify agency template",
      category: "UI replica",
      industry: "technology",
      sector: "agencies",
      clip: "rocket",
      accent: "lilac",
      problem: "Practice brief: rebuild a busy digital-agency template with mega menus, counters and animated sections.",
      solution: "A static rebuild of the Plexify homepage with its full navigation, service cards, case studies and motion.",
      highlights: ["Mega-menu navigation", "Animated counters and lettering"],
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://home-clone-six.vercel.app",
      repoUrl: "https://github.com/rohanboy17/home-clone",
    },
  ] satisfies Project[] as Project[],

  experience: [
    {
      title: "Full-Stack Developer & Tech Partner",
      org: "Self-employed",
      period: "2023 — Present",
      location: "Remote · India",
      clip: "rocket",
      points: [
        "Shipped {projectsShipped} websites, storefronts and web apps for startups, B2B manufacturers, agencies and e-commerce brands, per project or weekly.",
        "Built payment flows with Razorpay, role-based auth, and PostgreSQL/Prisma data models.",
        "Delivered on Next.js, React, Shopify and WooCommerce, deployed on Vercel with CI.",
      ],
    },
  ] satisfies TimelineItem[] as TimelineItem[],

  education: [
    {
      title: "B.Sc. in Computer Science",
      org: "Jogesh Chandra Chaudhuri College",
      period: "Aug 2020 — Sep 2023",
      location: "Tollygunge, Kolkata",
      clip: "grad",
      points: [
        "Core CS: Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks, Software Engineering, Theory of Computation.",
        "Programming in C, Java (OOP & Advanced Java) and Python; Information Security, Data Mining and Image Processing.",
        "College project: CURSED — an adventure game built with a teammate in Unreal Engine using Blueprints and C#.",
      ],
    },
    {
      title: "Higher Secondary (12th), Science",
      org: "Julpia Andharmanik High School",
      period: "Jan 2019 — Jun 2020",
      location: "Julpia, West Bengal",
      clip: "bulb",
      points: ["Mathematics, Physics, Chemistry and Biology."],
    },
  ] satisfies TimelineItem[] as TimelineItem[],

  achievements: [
    {
      kind: "National exam",
      title: "GATE 2023",
      status: "Qualified",
      issuer: "Graduate Aptitude Test in Engineering",
      field: "Computer Science & Information Technology",
      badge: "2023",
      description:
        "India's national engineering exam for postgraduate admissions at IITs and NITs and for PSU recruitment.",
      clip: "trophy",
      accent: "butter",
    },
    {
      kind: "Certification",
      title: "Cyber Security",
      status: "Completed",
      issuer: "Adamas University",
      field: "6-month programme",
      badge: "6 mo",
      description: "A six-month programme in cyber-security fundamentals.",
      clip: "shield",
      accent: "sky",
    },
  ] as {
    kind: string;
    title: string;
    status: string;
    issuer: string;
    field: string;
    badge: string;
    description: string;
    clip: Clip;
    accent: Accent;
    href?: string;
  }[],
};

export type Profile = typeof profile;

// Attach demo videos/posters recorded by `npm run record:demos` (unless set by hand above).
for (const p of profile.projects) {
  const media = (demoMedia as Record<string, { poster?: string; video?: string }>)[p.slug];
  p.poster ??= media?.poster;
  p.video ??= media?.video;
}

/* ---------- Stats: counted from the work above so they never fall behind it ---------- */
/** The year Rohan started building for the web. "Years building" counts up from it every January. */
const BUILDING_SINCE = 2022;
/** 65 → "60+": round down so a stat never claims more than is listed. */
const atLeast = (n: number) => `${Math.floor(n / 10) * 10}+`;
// Stack entries like "Custom theme" or "cPanel" describe the build or the host, not a technology.
const notTechnology = /^(custom|block|static|css animation|named pipes|windows services|hostinger|cpanel|google drive|google sheets)\b/i;
const technologies = new Set(
  profile.projects
    .flatMap((p) => p.stack)
    .map((t) => t.replace(/\s*\(.*?\)/g, "").replace(/\s+\d[\d.]*$/, "").trim())
    .filter((t) => !notTechnology.test(t)),
);
export const projectsShipped = atLeast(profile.projects.length);

// Copy can say "{projectsShipped}" and get the live count, so the bio never falls behind the work.
const withCount = (s: string) => s.replaceAll("{projectsShipped}", projectsShipped);
profile.about = profile.about.map(withCount);
for (const job of profile.experience) job.points = job.points.map(withCount);

/**
 * Homepage stats. A function rather than a constant so the year is read each time the page
 * renders: the homepage re-renders every few hours (`revalidate` in app/page.tsx and its data
 * fetches), so "Years building"
 * goes up by itself on 1 January, with no redeploy needed.
 */
export function getStats(now = new Date()) {
  return [
    { value: `${now.getFullYear() - BUILDING_SINCE}+`, label: "Years building for the web" },
    { value: projectsShipped, label: "Projects shipped" },
    { value: atLeast(profile.projects.filter((p) => p.liveUrl).length), label: "Live deployments" },
    { value: atLeast(technologies.size), label: "Technologies in production" },
  ];
}

export const featuredProjects = profile.projects.filter((p) => p.featured);
export const otherProjects = profile.projects.filter((p) => !p.featured);

/* ---------- Work categories ---------- */
// Each project's `category` string maps to one broad business category below.
// Every category gets its own page at /work/[slug].
export type Category = {
  slug: string;
  title: string;
  short: string;
  tagline: string;
  clip: Clip;
  accent: Accent;
  match: string[];
  /** Overrides the closing call to action on the category page. */
  cta?: { title: string; body: string };
};

export const categories: Category[] = [
  {
    slug: "web-apps",
    title: "Web Apps & SaaS",
    short: "Web Apps",
    tagline: "Full-stack products with auth, payments, dashboards and APIs — taken from idea to production.",
    clip: "rocket",
    accent: "lilac",
    match: ["Full-stack SaaS", "Dashboard UI", "Full-stack SaaS + Android", "Full-stack web app", "Mobile + full-stack", "Full-stack website", "Trading software", "Automation"],
  },
  {
    slug: "ecommerce",
    title: "E-Commerce & Online Stores",
    short: "E-Commerce",
    tagline: "Marketplaces and storefronts built on Next.js, WooCommerce and Shopify.",
    clip: "cart",
    accent: "mint",
    match: ["E-commerce platform", "E-commerce website", "E-commerce frontend", "WordPress / WooCommerce", "Shopify", "OpenCart"],
  },
  {
    slug: "business-sites",
    title: "Business & Brand Websites",
    short: "Business Sites",
    tagline: "Fast, premium marketing sites for B2B manufacturers, brands and local businesses.",
    clip: "globe",
    accent: "peach",
    match: ["B2B website", "Brand website", "Next.js website", "WordPress"],
  },
  {
    slug: "creative",
    title: "Creative & Interactive",
    short: "Creative",
    tagline: "Motion-rich, art-directed front-ends that make a brand feel premium.",
    clip: "palette",
    accent: "pink",
    match: ["Creative frontend"],
  },
  {
    slug: "replicas",
    title: "UI Replicas & Rebuilds",
    short: "Replicas",
    tagline: "Practice rebuilds of existing sites and themes, written from scratch to sharpen layout, motion and responsive detail. Not client work.",
    clip: "puzzle",
    accent: "butter",
    match: ["UI replica"],
    cta: {
      title: "Have a design that needs building?",
      body: "I turn Figma files and reference sites into fast, responsive front ends. Let's talk about yours.",
    },
  },
];

export function categoryOf(project: Project): Category {
  // Unmapped category strings fall back to Creative.
  return categories.find((c) => c.match.includes(project.category)) ?? categories.find((c) => c.slug === "creative")!;
}

export function projectsInCategory(slug: string): Project[] {
  // Featured first, so each category page leads with the strongest work.
  return profile.projects
    .filter((p) => categoryOf(p).slug === slug)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

export const categoryCounts = categories.map((c) => ({ ...c, count: projectsInCategory(c.slug).length }));

/* ---------- Industries (who the client is) ---------- */
// Categories above say *what* was built; industries say *who* it was built for, so a hotel
// owner can find relevant work. Each industry gets /industries/[slug] once it has projects.
// `keywords` are search synonyms. A sector with no projects still matches in search, which
// then offers the free demo instead.
export type IndustrySlug =
  | "retail"
  | "manufacturing"
  | "construction-property"
  | "logistics"
  | "agriculture-food"
  | "healthcare"
  | "travel-hospitality"
  | "finance"
  | "technology"
  | "jobs-hr"
  | "education-media";

export type Industry = {
  slug: IndustrySlug;
  title: string;
  short: string;
  /** How the free-demo offer names this trade: "Get a free {label} homepage demo". */
  label: string;
  clip: Clip;
  accent: Accent;
  /** SEO intro for the industry page. */
  intro: string;
  /** Search title for the industry page (60 characters max); defaults to "{short} Website & App Development — Rohan Mondal". */
  metaTitle?: string;
  /** "What I build for this industry" bullets. */
  builds: string[];
  keywords: string[];
  sectors: { slug: string; title: string; keywords: string[] }[];
};

export const industries: Industry[] = [
  {
    slug: "retail",
    title: "Retail & E-commerce",
    metaTitle: "E-commerce Website Development for Retail Brands",
    short: "Retail",
    label: "online store",
    clip: "cart",
    accent: "mint",
    intro:
      "Online stores and brand sites for shops selling fashion, jewelry, beauty, electronics, toys, pet products and more, built to load fast on phones and turn browsers into buyers.",
    builds: [
      "Shopify and WooCommerce stores with fast, mobile-first checkout",
      "Custom marketplaces with seller accounts, coupons and order management",
      "Product catalogues with filters, search and multi-currency pricing",
      "Brand sites with editorial lookbooks and collection storytelling",
    ],
    keywords: ["shop", "store", "online store", "ecommerce", "e-commerce", "retail", "brand", "boutique", "sell online", "products"],
    sectors: [
      { slug: "toys", title: "Toys & kids", keywords: ["toy", "kids", "children", "baby", "games"] },
      { slug: "fashion", title: "Fashion & luxury", keywords: ["fashion", "clothing", "apparel", "luxury", "handbag", "watch", "boutique"] },
      { slug: "jewelry", title: "Jewelry", keywords: ["jewelry", "jewellery", "jewel", "ornament", "gold", "silver", "bracelet", "necklace", "ring", "gem", "jade", "stone"] },
      { slug: "beauty", title: "Beauty & skincare", keywords: ["beauty", "skincare", "skin care", "cosmetics", "makeup", "salon"] },
      { slug: "home", title: "Home & furniture", keywords: ["home", "furniture", "bedding", "decor", "textiles", "homeware"] },
      { slug: "pets", title: "Pet products", keywords: ["pet", "pets", "dog", "cat", "pet food", "pet treats"] },
      { slug: "electronics", title: "Electronics & gadgets", keywords: ["electronics", "gadget", "mobile", "phone parts", "tech accessories", "drone", "repair parts"] },
      { slug: "outdoor", title: "Outdoor & sporting goods", keywords: ["outdoor", "sports", "sporting goods", "hunting", "firearms", "camping"] },
      { slug: "marketplaces", title: "Marketplaces", keywords: ["marketplace", "multi-vendor", "multi vendor", "sellers", "amazon like"] },
      { slug: "grocery", title: "Grocery & supermarkets", keywords: ["grocery", "supermarket", "kirana", "vegetables", "fruits", "food delivery"] },
    ],
  },
  {
    slug: "manufacturing",
    title: "Manufacturing & Industrial",
    metaTitle: "Website Design for Manufacturers & Exporters — B2B Sites",
    short: "Manufacturing",
    label: "manufacturing",
    clip: "factory",
    accent: "sky",
    intro:
      "B2B websites for manufacturers, exporters and suppliers: clear product catalogues, technical specs and quote requests that bring in qualified buyers from around the world.",
    builds: [
      "Product catalogues with technical specifications and downloadable data",
      "Quote-request and RFQ flows that land directly in your inbox",
      "Multilingual sites for international buyers (English, Chinese and more)",
      "Lead-focused B2B sites that look as solid as your factory",
    ],
    keywords: ["manufacturer", "manufacturing", "factory", "industrial", "exporter", "supplier", "b2b", "wholesale", "oem", "odm"],
    sectors: [
      { slug: "machinery", title: "Machinery & equipment", keywords: ["machinery", "machine", "equipment", "forklift", "heavy equipment", "tools"] },
      { slug: "electrical", title: "Electrical & power", keywords: ["electrical", "electric", "power", "grid", "switchgear", "cables"] },
      { slug: "lighting", title: "Lighting", keywords: ["lighting", "led", "lamp", "lights", "bulb"] },
      { slug: "materials", title: "Advanced materials & chemicals", keywords: ["materials", "chemical", "chemicals", "nanomaterials", "mxene", "science"] },
      { slug: "textiles", title: "Textiles", keywords: ["textile", "fabric", "mesh", "filter cloth", "garment"] },
      { slug: "appliances", title: "Home appliances", keywords: ["appliance", "appliances", "water dispenser", "water purifier", "kitchen"] },
      { slug: "auto-parts", title: "Auto & truck parts", keywords: ["auto parts", "car parts", "truck", "spare parts", "automotive"] },
      { slug: "packaging", title: "Packaging", keywords: ["packaging", "bottles", "boxes", "cosmetic packaging", "glass"] },
    ],
  },
  {
    slug: "construction-property",
    title: "Construction, Interiors & Property",
    metaTitle: "Construction & Real Estate Website Design",
    short: "Construction & Property",
    label: "construction",
    clip: "tools",
    accent: "peach",
    intro:
      "Websites for builders, building-material suppliers, interior designers and property managers, made to showcase projects and turn visitors into site visits and enquiries.",
    builds: [
      "Project portfolios and before/after galleries",
      "Material catalogues with finishes, sizes and quote requests",
      "Society and property-management software and marketing sites",
      "Bilingual sites for studios with international clients",
    ],
    keywords: ["construction", "builder", "contractor", "property", "interior", "architecture", "real estate", "building"],
    sectors: [
      { slug: "building-materials", title: "Building materials", keywords: ["building materials", "tiles", "marble", "stone", "cement"] },
      { slug: "construction", title: "Construction & trading", keywords: ["construction", "contractor", "builder", "civil", "trading"] },
      { slug: "interiors", title: "Interior design & furniture", keywords: ["interior", "interior design", "furniture", "showroom", "decor", "architect"] },
      { slug: "property-management", title: "Property & society management", keywords: ["property management", "housing society", "apartment", "facility management", "maintenance"] },
      { slug: "real-estate", title: "Real estate agencies", keywords: ["real estate", "realtor", "broker", "property listing", "flats", "rent"] },
    ],
  },
  {
    slug: "logistics",
    title: "Logistics & Shipping",
    metaTitle: "Logistics & Shipping Company Website Design",
    short: "Logistics",
    label: "logistics",
    clip: "truck",
    accent: "butter",
    intro:
      "Stores and lead-generation sites for logistics, shipping and container businesses, with clear pricing, delivery coverage and fast quote requests.",
    builds: [
      "Container and equipment stores with delivery quotes",
      "Freight quote calculators and tracking pages",
      "Multi-location service pages that rank in local search",
    ],
    keywords: ["logistics", "shipping", "freight", "cargo", "transport", "delivery", "courier"],
    sectors: [
      { slug: "containers", title: "Shipping containers", keywords: ["container", "containers", "shipping container", "storage container", "modular"] },
      { slug: "freight", title: "Freight & courier", keywords: ["freight", "courier", "parcel", "tracking", "forwarding", "trucking"] },
    ],
  },
  {
    slug: "agriculture-food",
    title: "Agriculture & Food",
    short: "Agri & Food",
    label: "food & agri",
    clip: "coffee",
    accent: "mint",
    intro:
      "Websites for food producers, agri suppliers and exporters: product ranges, certifications and bulk or private-label enquiries, made easy for buyers.",
    builds: [
      "Bulk and B2B ordering with destination-based quotes",
      "Private-label and OEM service pages",
      "Product catalogues with specs, certifications and packaging options",
    ],
    keywords: ["agriculture", "farm", "food", "agri", "fertilizer", "food products", "fmcg"],
    sectors: [
      { slug: "agri", title: "Fertilizers & agri supplies", keywords: ["fertilizer", "fertiliser", "agri", "seeds", "farming", "crop"] },
      { slug: "tea", title: "Tea & beverages", keywords: ["tea", "coffee", "beverage", "drinks", "matcha"] },
      { slug: "meat", title: "Meat & poultry", keywords: ["meat", "chicken", "poultry", "fish", "seafood"] },
      { slug: "restaurants", title: "Restaurants & cafés", keywords: ["restaurant", "cafe", "café", "bakery", "menu", "food delivery", "cloud kitchen", "bar"] },
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare & Wellness",
    metaTitle: "Website Design for Clinics, Doctors & Healthcare",
    short: "Healthcare",
    label: "healthcare",
    clip: "health",
    accent: "pink",
    intro:
      "Trustworthy websites and platforms for clinics, wellness businesses and medical-device makers, with clear services, doctor profiles and easy appointment requests.",
    builds: [
      "Clinic sites with doctor profiles and appointment booking",
      "Medical-device product sites for B2B buyers and distributors",
      "Wellness directories and lead-generation platforms",
    ],
    keywords: ["healthcare", "health", "medical", "wellness", "clinic", "hospital", "doctor"],
    sectors: [
      { slug: "medical-devices", title: "Medical devices", keywords: ["medical device", "medical equipment", "healthtech"] },
      { slug: "clinics", title: "Clinics & doctors", keywords: ["clinic", "doctor", "hospital", "psychiatrist", "mental health", "aesthetic", "physician"] },
      { slug: "spa", title: "Spa & wellness", keywords: ["spa", "massage", "wellness", "salon", "beauty parlour"] },
      { slug: "fitness", title: "Fitness", keywords: ["fitness", "gym", "yoga", "wearable", "workout", "trainer"] },
      { slug: "dental", title: "Dental", keywords: ["dental", "dentist", "teeth", "orthodontist"] },
      { slug: "pharmacy", title: "Pharmacies", keywords: ["pharmacy", "apotheke", "chemist", "medicines", "drugstore", "online pharmacy"] },
    ],
  },
  {
    slug: "travel-hospitality",
    title: "Travel & Hospitality",
    metaTitle: "Travel & Tour Website Design — Booking-Ready Sites",
    short: "Travel & Hospitality",
    label: "travel",
    clip: "globe",
    accent: "sky",
    intro:
      "Booking-ready websites for travel agencies, tour operators, hotels and charter companies, with package pages, enquiry forms and trip-planning flows.",
    builds: [
      "Tour and package pages with quote-based or online booking",
      "Search and booking flows for flights, charters and stays",
      "Fast, image-rich sites that look great on phones",
    ],
    keywords: ["travel", "tourism", "hospitality", "tour", "booking", "holiday", "trip"],
    sectors: [
      { slug: "travel-agencies", title: "Travel agencies", keywords: ["travel agency", "tour operator", "holiday packages", "visa", "tourism"] },
      { slug: "aviation", title: "Private aviation & charter", keywords: ["private jet", "jet", "charter", "aviation", "flight", "airline"] },
      { slug: "hotels", title: "Hotels & resorts", keywords: ["hotel", "hotels", "resort", "homestay", "guest house", "rooms", "booking engine", "villa", "hostel"] },
      { slug: "tours", title: "Tours & activities", keywords: ["tours", "activities", "excursion", "adventure", "experiences"] },
    ],
  },
  {
    slug: "finance",
    title: "Finance & Professional Services",
    short: "Finance",
    label: "finance",
    clip: "money",
    accent: "lilac",
    intro:
      "Websites, tools and platforms for fintechs, traders, accountants and legal-document businesses, where trust, security and clear workflows come first.",
    builds: [
      "Fintech and payments marketing sites",
      "Secure SaaS for documents, e-signatures and audits",
      "Trading and market-data tools",
      "Lead-focused sites for accounting and audit practices",
    ],
    keywords: ["finance", "fintech", "accounting", "legal", "professional services", "bank", "payments", "insurance"],
    sectors: [
      { slug: "fintech", title: "Payments & fintech", keywords: ["payments", "fintech", "wallet", "payment gateway"] },
      { slug: "trading", title: "Trading & investing", keywords: ["trading", "stock market", "broker", "amibroker", "market data", "investing"] },
      { slug: "accounting", title: "Accounting & audit", keywords: ["accounting", "audit", "accountant", "ca firm", "tax", "bookkeeping", "smsf"] },
      { slug: "legal", title: "Legal & documents", keywords: ["legal", "law firm", "lawyer", "contracts", "e-signature", "esign", "documents"] },
    ],
  },
  {
    slug: "technology",
    title: "Technology & SaaS",
    short: "Tech & SaaS",
    label: "SaaS",
    clip: "rocket",
    accent: "lilac",
    intro:
      "SaaS products, platforms and internal tools for tech companies and startups: dashboards, auth, payments and APIs, taken from idea to production.",
    builds: [
      "SaaS MVPs with auth, roles, billing and dashboards",
      "Customer-support and helpdesk apps (web + Android)",
      "Gaming, gig and marketplace platforms with wallets",
      "Automations that connect your tools (n8n, APIs, AI)",
    ],
    keywords: ["saas", "software", "startup", "platform", "app", "tech", "dashboard", "it company"],
    sectors: [
      { slug: "telecom", title: "Telecom & VoIP", keywords: ["telecom", "voip", "sip", "call center", "calls"] },
      { slug: "support", title: "Helpdesk & support", keywords: ["helpdesk", "support", "ticketing", "customer service", "crm"] },
      { slug: "gig", title: "Gig & task platforms", keywords: ["gig", "micro task", "freelance platform", "earning platform", "task"] },
      { slug: "gaming", title: "Gaming & eSports", keywords: ["gaming", "esports", "tournament", "game"] },
      { slug: "marketing", title: "Marketing automation", keywords: ["marketing", "automation", "n8n", "influencer", "instagram", "lead generation"] },
      { slug: "agencies", title: "Digital agencies", keywords: ["agency", "digital agency", "seo agency", "marketing agency", "studio"] },
    ],
  },
  {
    slug: "jobs-hr",
    title: "Jobs & HR",
    short: "Jobs & HR",
    label: "job portal",
    clip: "briefcase",
    accent: "peach",
    intro:
      "Job boards and hiring platforms with employer dashboards, candidate profiles and application flows that work on any phone.",
    builds: [
      "Job boards with employer and job-seeker accounts",
      "Application flows with text, image and video responses",
      "Recruitment-agency sites with job listings",
    ],
    keywords: ["jobs", "hiring", "recruitment", "hr", "careers", "job portal", "staffing"],
    sectors: [
      { slug: "job-boards", title: "Job boards", keywords: ["job board", "job portal", "naukri like", "job listings"] },
      { slug: "recruitment", title: "Recruitment agencies", keywords: ["recruitment", "staffing", "placement agency", "headhunter", "manpower"] },
    ],
  },
  {
    slug: "education-media",
    title: "Education, Non-profit & Media",
    short: "Education & Media",
    label: "education",
    clip: "grad",
    accent: "butter",
    intro:
      "Websites for colleges, training institutes, NGOs and news publishers: clear programmes, admissions and donation calls to action, and fast content pages.",
    builds: [
      "Admission-focused sites for colleges and training institutes",
      "NGO sites with causes, programmes and donation CTAs",
      "News portals with categories and fast article pages",
    ],
    keywords: ["education", "school", "college", "ngo", "non-profit", "charity", "news", "media", "coaching"],
    sectors: [
      { slug: "colleges", title: "Colleges & training", keywords: ["college", "institute", "training", "coaching", "pgdm", "university", "course"] },
      { slug: "ngo", title: "NGOs & charities", keywords: ["ngo", "charity", "non-profit", "nonprofit", "foundation", "donation"] },
      { slug: "news", title: "News & media", keywords: ["news", "media", "magazine", "blog", "portal", "publisher"] },
      { slug: "schools", title: "Schools", keywords: ["school", "kindergarten", "preschool", "playschool", "academy"] },
    ],
  },
];

export function industryOf(project: Project): Industry {
  return industries.find((i) => i.slug === project.industry)!;
}

export function sectorOf(project: Project) {
  return industryOf(project).sectors.find((s) => s.slug === project.sector)!;
}

export function projectsInIndustry(slug: IndustrySlug): Project[] {
  // Featured first, then the ranked order of `profile.projects`.
  return profile.projects
    .filter((p) => p.industry === slug)
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
}

/** Industries with at least one real (non-replica) project; only these get a landing page. */
export const liveIndustries = industries.filter((i) =>
  profile.projects.some((p) => p.industry === i.slug && p.category !== "UI replica"),
);

// Fail the build if a project points at a sector its industry doesn't have.
for (const p of profile.projects) {
  if (!industries.find((i) => i.slug === p.industry)?.sectors.some((s) => s.slug === p.sector)) {
    throw new Error(`Project "${p.slug}" has unknown sector "${p.industry}/${p.sector}"`);
  }
}

/* ---------- Services (for clients) ---------- */
// Each service gets a landing page at /services/[slug], written for the searches clients actually make.
export type Service = {
  slug: string;
  /** Short name for cards, nav and breadcrumbs. */
  title: string;
  /** Page heading — includes the phrase clients search for. */
  heading: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  clip: Clip;
  accent: Accent;
  intro: string[];
  /** Who this service is for. */
  idealFor: string[];
  deliverables: { title: string; body: string }[];
  stack: string[];
  /** Slugs of pricing plans (src/content/pricing.ts) that fit this service, cheapest first. */
  plans: string[];
  /** Slugs of projects in `profile.projects` that prove this service. */
  projects: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    heading: "Website design & development for businesses",
    metaTitle: "Website Design & Development Services in India",
    metaDescription:
      "Website design and development from a tech partner in India: fast, SEO-ready business sites, per project or weekly. Free homepage mockup.",
    tagline: "Fast, premium websites that turn visitors into enquiries.",
    clip: "globe",
    accent: "peach",
    intro: [
      "Your website is often the first conversation a customer has with your business. I design and build fast, mobile-first websites that explain what you do clearly, load in under two seconds and make it easy to get in touch.",
      "I've built sites for manufacturers, exporters, brands, travel companies and non-profits in the US, the UK, Germany, Canada, the UAE, the rest of Europe, Morocco, China and India, including multilingual sites for international buyers.",
    ],
    idealFor: [
      "Businesses that need a new site or a redesign of an outdated one",
      "B2B manufacturers and exporters selling to global buyers",
      "Startups that need a launch-ready marketing site",
      "Institutes, clinics, agencies and non-profits",
    ],
    deliverables: [
      { title: "Custom design", body: "A layout designed around your brand and your customers — no generic template look." },
      { title: "Mobile-first build", body: "Pixel-perfect on phones, tablets and desktops, tested on real devices." },
      { title: "SEO foundations", body: "Clean headings, metadata and fast Core Web Vitals on every site, with full SEO setup and Google listings from the Business plan up." },
      { title: "Lead capture", body: "Contact forms, quote requests and WhatsApp buttons that deliver straight to your inbox." },
      { title: "Editable content", body: "A CMS (WordPress or headless) when your team needs to update pages without a developer." },
      { title: "Launch & hosting", body: "Domain, hosting, SSL and analytics set up, plus free support after launch and optional monthly Care." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "WordPress", "Vercel"],
    projects: ["yunjing-technology", "furui-machinery", "zhenyang-electric", "wolf-rocks", "newco", "asset-care"],
    plans: ["launch", "business", "care"],
    faqs: [
      {
        q: "How long does a business website take?",
        a: "A Launch site (up to 5 pages) is live in 2–3 days and a Business site (up to 15 pages) in 4–5 days, after you approve the free homepage mockup. Larger custom builds take 2–4 weeks.",
      },
      {
        q: "How much does a website cost?",
        a: "Every website gets a fixed, one-time quote, sent within 24 hours of you telling me about your pages, features and deadline. It includes a free domain and hosting for the first year, and you see a free homepage mockup before you pay anything.",
      },
      {
        q: "Will my website show up on Google?",
        a: "Every site I build is fast, mobile-friendly and has proper headings and metadata. From the Business plan up, I also add a sitemap and structured data, set up Google Search Console so your pages get indexed, and create your Google Business Profile, Bing Places and Apple Maps listings so local customers find you.",
      },
      {
        q: "Can I edit the website myself after launch?",
        a: "Yes. If you need to edit content regularly, I build on WordPress or connect a headless CMS so you can update text, images and pages without touching code.",
      },
      {
        q: "Do you redesign existing websites?",
        a: "Yes. I can redesign an outdated site, move it to a faster platform and keep your existing URLs and search rankings intact with proper redirects.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    heading: "E-commerce website development: Shopify, WooCommerce & custom stores",
    metaTitle: "Shopify & WooCommerce Developer in India — Online Stores",
    metaDescription:
      "Shopify, WooCommerce and custom online stores, built and then looked after: payments, notifications, stock and SEO. Free store mockup with your products.",
    tagline: "Your online store, built and then looked after, on Shopify, WooCommerce or custom.",
    clip: "cart",
    accent: "mint",
    intro: [
      "I build online stores that are fast, easy to browse on a phone and simple to check out from, because every extra second and every extra step costs sales.",
      "I've built Shopify themes, WooCommerce stores with custom plugins for B2B checkout and freight estimates, and a full multi-vendor marketplace in Next.js with seller onboarding and admin operations, for sellers in India, the US and Europe.",
      "After launch I stay on as your go-to person: payments, WhatsApp and email notifications, stock, updates and getting found on Google. Not sure yet? I'll make a free mockup of your store with your own products in 3–4 working hours.",
    ],
    idealFor: [
      "Brands launching their first online store",
      "Stores that are slow, dated or hard to use on mobile",
      "B2B suppliers who need quotes, bulk orders or custom checkout",
      "Marketplaces with multiple sellers",
    ],
    deliverables: [
      { title: "Shopify stores", body: "Custom Online Store 2.0 themes and sections, tuned for speed and conversions." },
      { title: "WooCommerce stores", body: "WordPress stores with custom plugins for B2B pricing, shipping and checkout." },
      { title: "Custom marketplaces", body: "Next.js + PostgreSQL platforms with multi-vendor dashboards and payouts." },
      { title: "Payments", body: "Stripe, PayPal, Apple Pay, Google Pay, Razorpay and UPI, verified on the server." },
      { title: "Product catalogue", body: "Categories, filters and search that help customers find the right product fast." },
      { title: "Store redesigns", body: "Modernise an existing store without losing products, orders or SEO." },
    ],
    stack: ["Shopify", "Liquid", "WooCommerce", "WordPress", "Next.js", "Razorpay", "Stripe", "PostgreSQL"],
    projects: ["toyco-india", "containers-unlimited", "euro-agro-fertilizers", "aureve", "marento-home", "ufixpro"],
    plans: ["store", "care", "fix-upgrade"],
    faqs: [
      {
        q: "How much does an online store cost?",
        a: `Stores get a fixed quote based on your catalogue, payments and integrations. A typical store includes up to 50 products uploaded for you, card, PayPal, Stripe, Apple Pay, Google Pay, UPI and cash-on-delivery payments, multi-currency prices, and ${plan("store").freeSupport} of free support. Shopify, hosting and payment-gateway fees are paid to those providers in your name.`,
      },
      {
        q: "Shopify or WooCommerce — which is right for me?",
        a: "Shopify is best if you want a fully hosted store with minimal maintenance. WooCommerce suits businesses that want full control, custom B2B logic or no monthly platform fees. I'll recommend one based on your products and budget.",
      },
      {
        q: "Can you migrate my existing store?",
        a: "Yes. I can move products, customers and content to a new platform or theme, and set up redirects so you keep your search rankings.",
      },
      {
        q: "Which payment gateways do you integrate?",
        a: "Stripe, PayPal, Apple Pay, Google Pay, Razorpay and UPI, as well as any gateway with a documented API.",
      },
      {
        q: "Do you build multi-vendor marketplaces?",
        a: "Yes. I built Toyco India, a multi-vendor toy marketplace with seller onboarding and KYC, carts, coupons, orders and an admin panel, on Next.js and PostgreSQL.",
      },
    ],
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    heading: "WordPress development: custom themes & plugins",
    metaTitle: "WordPress Developer in India — Custom Themes & Plugins",
    metaDescription:
      "WordPress development in India: custom themes, plugins, WooCommerce, speed fixes and redesigns, per project or weekly. White-label work for agencies.",
    tagline: "Custom themes and plugins your team can edit without breaking anything.",
    clip: "tools",
    accent: "butter",
    intro: [
      "WordPress is ideal when your team wants to publish and edit content without a developer. I build custom block themes and plugins instead of stacking page builders, so the site stays fast, secure and easy to edit.",
      "I've built a full job-board plugin, a B2B commerce suite for WooCommerce, editable corporate themes and news sites.",
    ],
    idealFor: [
      "Businesses that update their content often",
      "Slow or broken WordPress sites that need fixing",
      "Projects that need a custom feature no plugin offers",
      "Publishers, job boards and membership sites",
    ],
    deliverables: [
      { title: "Custom block themes", body: "Lightweight themes designed for your brand, editable in the block editor." },
      { title: "Custom plugins", body: "Job boards, B2B checkout, booking and other features built to spec." },
      { title: "WooCommerce", body: "Stores with custom product logic, shipping and checkout." },
      { title: "Speed & security", body: "Fix slow pages, clean up plugins and harden the install." },
      { title: "Redesigns & fixes", body: "Mobile fixes, redesigns and migrations without losing content." },
      { title: "Training & handover", body: "A short walkthrough so your team can manage the site confidently." },
    ],
    stack: ["WordPress", "PHP", "WooCommerce", "Block themes", "Elementor", "MySQL"],
    projects: ["cockroach-jobs", "book-spa", "pushkey", "euro-agro-fertilizers", "hype-associates", "xinke-tea"],
    plans: ["business", "care", "fix-upgrade"],
    faqs: [
      {
        q: "Can you fix or speed up my existing WordPress site?",
        a: `Yes. I audit slow pages, remove heavy plugins, optimise images and caching, and fix mobile layout problems. One-off fixes on a site another developer built are billed by the hour, and I quote the hours before starting; sites I built are covered by free support, then Care.`,
      },
      {
        q: "Do you use page builders?",
        a: "Only when a client already relies on one, such as Elementor. For new builds I prefer custom block themes, which are faster and easier to maintain.",
      },
      {
        q: "Can you build a custom plugin?",
        a: "Yes. I've built custom plugins for job boards, B2B checkout, freight estimates and editable content blocks.",
      },
    ],
  },
  {
    slug: "web-app-development",
    title: "Web App & SaaS Development",
    heading: "Custom web app & SaaS development",
    metaTitle: "Custom Web App & SaaS Development — Hire a Next.js Developer",
    metaDescription:
      "Custom web apps, SaaS platforms, dashboards, portals and APIs built end to end by a tech partner in India. Per project or weekly.",
    tagline: "Custom software for the work spreadsheets and off-the-shelf tools can't handle.",
    clip: "rocket",
    accent: "sky",
    intro: [
      "When your business outgrows spreadsheets and off-the-shelf tools, a custom web app fits your exact workflow. I build SaaS products, dashboards, portals and internal tools end to end: database, API, interface and deployment.",
      "Recent builds include a multi-company e-signature platform, a VoIP route-testing suite with live dashboards, and an eSports tournament platform with wallets and an anti-cheat approval flow.",
    ],
    idealFor: [
      "Founders building a SaaS MVP",
      "Companies replacing spreadsheets with a proper system",
      "Teams that need a customer portal or admin dashboard",
      "Products that need payments, roles and reporting",
    ],
    deliverables: [
      { title: "MVP to production", body: "Scope a lean first version, launch it, then iterate with real users." },
      { title: "Auth & roles", body: "Secure sign-in, teams, permissions and audit trails." },
      { title: "Payments & billing", body: "Subscriptions, wallets and invoices with Razorpay or Stripe." },
      { title: "Dashboards & reports", body: "KPIs, charts and exports that help you run the business." },
      { title: "APIs & integrations", body: "REST APIs, webhooks and connections to the tools you already use." },
      { title: "Deployment & CI", body: "Vercel or Docker deployments with automated checks on every change." },
    ],
    stack: ["Next.js", "React", "TypeScript", "Node.js", "Express", "PostgreSQL", "Prisma", "Laravel", "Docker"],
    projects: ["signawaydocs", "routequire", "jetseasyy", "freeearnhub", "game-arena", "rupashi-enterprise"],
    plans: ["app", "secure-starter", "secure-business", "secure-enterprise"],
    faqs: [
      {
        q: "Can you build an MVP for my startup?",
        a: "Yes. We start by agreeing the smallest version that proves your idea, I build and launch it, and we add features based on what users actually do.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code lives in your GitHub repository and the hosting is in your accounts, so you're never locked in to me.",
      },
      {
        q: "Can you work on an existing codebase?",
        a: "Yes. I can add features, fix bugs, improve performance or modernise an existing React, Next.js, Node.js, PHP or Laravel application.",
      },
      {
        q: "How do we communicate during the project?",
        a: "You'll get regular progress updates and a live preview link you can click through, and you can reach me on email, WhatsApp or video calls in your time zone.",
      },
      {
        q: "How secure will my web app be?",
        a: "Every build gets HTTPS, hashed passwords, role-based access and rate limiting. The Web + App Suites add an automated vulnerability scan and a written security report, two-factor login and audit logs from Secure Business up, and field encryption, load testing and a disaster-recovery plan in Secure Enterprise. An outside VAPT test by an independent security firm is included in Secure Enterprise and available as an add-on, at cost, for the other plans.",
      },
    ],
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    heading: "Mobile app development for Android & iOS",
    metaTitle: "Hire a Mobile App Developer in India — Android & iOS Apps",
    metaDescription:
      "Android and iOS apps from a tech partner in India: React Native apps with the backend, push notifications and admin panel. Per project or weekly.",
    tagline: "Cross-platform apps with the backend and admin panel to run them.",
    clip: "phone",
    accent: "lilac",
    intro: [
      "I build mobile apps with React Native (Expo), so one codebase runs on both Android and iOS, which saves you time and budget compared with two separate native apps.",
      "Because I'm a full-stack developer, you get the whole product: the app, the API and database behind it, and the web dashboard your team uses to manage it. I've shipped apps to Google Play, including a helpdesk app with push notifications and a VoIP testing suite that also runs as an Android app.",
    ],
    idealFor: [
      "Startups launching an MVP on Android and iOS",
      "Businesses turning an internal process into an app for staff",
      "Companies that already have a website or web app and need a mobile version",
      "Service businesses that need bookings, tickets or notifications",
    ],
    deliverables: [
      { title: "Android & iOS app", body: "One React Native codebase, tested on real devices and published to the app stores." },
      { title: "Backend & API", body: "Secure APIs, authentication, roles and a database designed for your data." },
      { title: "Admin dashboard", body: "A web panel to manage users, content, orders or tickets." },
      { title: "Push notifications", body: "Timely alerts that bring users back into the app." },
      { title: "Web-to-app", body: "Turn an existing web app into an installable Android/iOS app with Capacitor." },
      { title: "Store release", body: "Google Play and App Store listings, builds and updates handled for you." },
    ],
    stack: ["React Native", "Expo", "TypeScript", "Capacitor", "Node.js", "PHP", "PostgreSQL", "MySQL"],
    projects: ["organisedesk", "routequire", "freeearnhub", "game-arena"],
    plans: ["app", "secure-starter", "secure-business", "secure-enterprise"],
    faqs: [
      {
        q: "Do you build for both Android and iOS?",
        a: "Yes. I use React Native with Expo, so one codebase produces both an Android and an iOS app. That usually costs far less than building two native apps.",
      },
      {
        q: "Can you also build the backend and admin panel?",
        a: "Yes, that's my strength as a full-stack developer. I build the API, database and web admin dashboard alongside the app, so everything works together.",
      },
      {
        q: "Will you publish the app to Google Play and the App Store?",
        a: "Yes. I prepare the store listings and builds and handle the submission process. The developer accounts stay in your name, so you own the app.",
      },
      {
        q: "I already have a website. Can it become an app?",
        a: "Often, yes. A web app can be wrapped as a native Android/iOS app with Capacitor, or I can build a dedicated React Native app that shares your existing backend.",
      },
      {
        q: "How much does an app cost?",
        a: "Apps are quoted after a free scoping call, where we agree the screens, features, backend and admin panel. You get a fixed price and timeline before any work starts, and you pay in parts as each milestone is delivered.",
      },
    ],
  },
  {
    slug: "seo-services",
    title: "SEO",
    heading: "SEO services: technical, on-page and local SEO",
    metaTitle: "SEO Services in India: Technical, On-Page & Local SEO",
    metaDescription:
      "Technical, on-page and local SEO from a tech partner in India: speed, Search Console, Google Business Profile and map listings. Per project or weekly.",
    tagline: "Get found on Google: technical, on-page and local SEO.",
    clip: "chart",
    accent: "pink",
    intro: [
      "SEO works best when the person fixing it can also change the code. I fix what stops Google from crawling and ranking your pages, then keep the basics right every month.",
      "I've fixed speed, security and accessibility problems on a business news site, audited 462 links on an online pharmacy's information pages and removed 72 dead ones, and I set up Search Console, Google Business Profile and map listings on the sites I build.",
    ],
    idealFor: [
      "Sites that load slowly or don't show up on Google",
      "Local businesses that want to appear on Google Maps",
      "Agencies that need technical SEO done for their clients",
      "Sites that lost traffic after a redesign or move",
    ],
    deliverables: [
      { title: "Technical SEO", body: "Speed, Core Web Vitals, crawling and indexing fixes, sitemaps and structured data." },
      { title: "On-page SEO", body: "Titles, descriptions, headings, internal links and broken links, page by page." },
      { title: "Local SEO", body: "Google Business Profile, Bing Places and Apple Maps listings, kept up to date." },
      { title: "Search Console", body: "Set up, pages submitted for indexing and errors fixed as Google reports them." },
      { title: "Redesign protection", body: "Redirects and checks so a new site keeps the rankings the old one earned." },
      { title: "Monthly check", body: "A short report on what changed, what I fixed and what to do next." },
    ],
    stack: ["Google Search Console", "Google Business Profile", "Bing Webmaster Tools", "PageSpeed Insights", "Schema.org", "IndexNow"],
    projects: ["business-review-live", "mediplus-berlin", "toyco-india"],
    plans: ["fix-upgrade", "care"],
    faqs: [
      {
        q: "How long does SEO take to work?",
        a: "Technical fixes count as soon as Google crawls your pages again, often within days or weeks. Ranking for competitive searches usually takes a few months. I won't promise a number one position, because nobody honest can.",
      },
      {
        q: "Can you do SEO for our agency's clients?",
        a: "Yes, under your brand. I can take on technical and on-page fixes per project, or ongoing SEO work weekly.",
      },
      {
        q: "How is SEO priced?",
        a: "Per project (a fixed price for a clear list of fixes) or weekly for ongoing work. You get the price before any work starts.",
      },
    ],
  },
  {
    slug: "automation-ai-integrations",
    title: "Automation & AI",
    heading: "Business automation & AI integrations",
    metaTitle: "Business Automation & AI Integration Services (n8n, APIs)",
    metaDescription:
      "Workflow automation, scripts and AI integrations that remove manual work: n8n, APIs, OpenAI and Google Sheets, from a tech partner in India.",
    tagline: "Workflows, scripts and AI that take repetitive work off your team.",
    clip: "bolt",
    accent: "butter",
    intro: [
      "If your team copies data between tools, sends the same messages by hand or builds the same report every week, that work can usually run by itself.",
      "I've built an n8n workflow that finds Instagram influencers by hashtag, filters them and sorts them with OpenAI, and a Python service with a C++ plugin that brings live market data from a broker's API into AmiBroker.",
    ],
    idealFor: [
      "Teams doing the same manual task every day or week",
      "Businesses whose tools don't talk to each other",
      "Agencies that need automations built for their clients",
      "Businesses that want to use AI in a real process",
    ],
    deliverables: [
      { title: "Workflow automation", body: "n8n workflows or custom code that move data between your apps on a schedule or trigger." },
      { title: "Scripts & tools", body: "Python and Node.js scripts for imports, exports, reports and clean-ups." },
      { title: "API integrations", body: "Connect your store, CRM, payments, sheets and other tools through their APIs and webhooks." },
      { title: "AI integrations", body: "OpenAI for sorting, summarising, tagging and drafting, inside the tools you already use." },
      { title: "Alerts", body: "WhatsApp or email messages when an order, lead or error needs attention." },
      { title: "Handover", body: "Clear notes on how each automation works, so it doesn't depend on one person." },
    ],
    stack: ["n8n", "Python", "Node.js", "OpenAI", "Apify", "Google Sheets", "REST APIs", "Webhooks"],
    projects: ["instagram-influencer-automation", "kotak-amibroker-bridge"],
    plans: [],
    faqs: [
      {
        q: "What can be automated?",
        a: "Most work that follows the same steps every time: copying data between tools, sending order or lead notifications, building reports, tagging or sorting records, and moving files.",
      },
      {
        q: "Do I need to buy new software?",
        a: "Usually not. I connect the tools you already use. n8n can run on a small server in your own account, so you don't pay per task.",
      },
      {
        q: "How is automation priced?",
        a: "Per project (a fixed price for a clear workflow) or weekly when you have a list of things to automate. You get the price before any work starts.",
      },
    ],
  },
];

/** How every project runs, shown on the homepage, services and contact pages. */
export const workProcess = [
  { title: "Tell me what you need", body: "Reply to my email, send a WhatsApp or use the form. I reply within 4 working hours." },
  { title: "Start small", body: "Get a free mockup of your homepage or store in 3–4 working hours, or give me one small paid task." },
  { title: "Agree the price", body: "Per project (a fixed price) or weekly (stop any week). Agreed in writing before any work starts." },
  { title: "I build it and stay on", body: "You follow progress on a live preview link. After launch I stay your go-to person for updates, fixes and growth." },
];

/** Reasons to work together, shown on the services hub. */
export const whyHire = [
  { title: "One partner instead of several freelancers", body: "Websites, stores, apps, software, SEO and automation from one person who knows your whole setup." },
  { title: "Works under your brand", body: "Agencies get white-label work: your brand, your client, and I stay in the background." },
  { title: "Work the way that suits you", body: "A fixed-price project, weekly help, a monthly care plan or a dedicated developer. No long contracts." },
  { title: "Stays after launch", body: "I stay responsible for what I build: updates, fixes and the next improvement." },
  { title: "You own everything", body: "Code, domains and hosting stay in your accounts. No lock-in." },
  { title: "Your time zone", body: "Based in India (IST), with overlap for UK/EU working hours and async updates for the US and Australia." },
];

/** The two offers my outreach makes: agencies (white-label) and product businesses (online store). */
export const partnerOffers = [
  {
    id: "agencies",
    eyebrow: "For agencies",
    title: "An extra developer on your team, under your brand.",
    body: "For software, IT, web, SEO and marketing agencies. I work on your client projects like a member of your team.",
    points: [
      "White-label: your brand, your client. I stay in the background.",
      "One partner instead of several freelancers: web, apps, software, SEO and automation.",
      "Pay per project (a fixed price agreed upfront) or weekly (stop any week), or keep me on as a dedicated developer.",
      "Start with one small paid task from your backlog, so you can judge my quality and speed.",
    ],
    cta: "Send me a small task",
    whatsapp: "Hi Rohan, I run an agency and have a small task we could start with.",
  },
  {
    id: "businesses",
    eyebrow: "For businesses",
    title: "Your online store, and someone to look after it.",
    body: "For shops, makers and wholesalers that sell products but don't sell online yet.",
    points: [
      "I build your online store on Shopify, WooCommerce or a custom stack.",
      "I stay on as your go-to person: payments, WhatsApp and email notifications, stock, updates and getting found on Google.",
      "A free mockup of your store with your own products, in 3–4 working hours. No obligation.",
      "The price is fixed and agreed before any work starts. After launch, a monthly care plan keeps the store updated and safe.",
    ],
    cta: "Get a free store mockup",
    whatsapp: "Hi Rohan, I'd like a free mockup of my online store.",
  },
];

/** "How we can work together", shown on the homepage and services hub. */
export const workModels = [
  { clip: "target", title: "Per project", body: "A fixed price, agreed upfront, for a clear scope. You pay in parts as the work is delivered." },
  { clip: "coffee", title: "Weekly", body: "A set amount of my time each week for ongoing work. Stop any week, no contract." },
  { clip: "shield", title: "Monthly care plan", body: "After launch I keep your site, store or app updated, backed up, secure and online, with a few hours of changes every month. Cancel anytime." },
  { clip: "briefcase", title: "Dedicated developer", body: "Need someone on your team regularly? I work as your dedicated developer on an agreed schedule, across your websites, apps and tools." },
  { clip: "sparkles", title: "Start small", body: "Not sure yet? Start with one small paid task, or a free mockup of your homepage or store in 3–4 working hours. Then decide." },
] as const;

/** General questions, shown on the services hub. */
export const generalFaqs = [
  {
    q: "How much does a website or app cost?",
    a: "You choose per project or weekly. Per project, you get a fixed price within 24 hours of telling me what you need, agreed before any work starts and paid in parts as the work is delivered. Weekly, you get a set amount of my time each week and can stop any week, with no contract. After launch you can keep me on a monthly care plan, or hire me as a dedicated developer for your team. You can also see a free mockup of your homepage or store first.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. I work with clients worldwide and have delivered projects for businesses in the US, the UK, Germany, Canada, the UAE, the Netherlands, Morocco, China and across India. I communicate in English, Hindi and Bengali.",
  },
  {
    q: "How do payments work?",
    a: "Per project: websites are 50% after you approve the mockup and 50% at launch; online stores, apps and larger builds are 30% to start, 40% after design approval and 30% at launch. Weekly: paid at the start of each week. I accept PayPal, Binance, bank transfer and UPI, so paying from anywhere in the world is easy.",
  },
  {
    q: "Do you offer support after launch?",
    a: `Yes. Every plan includes free support after launch: ${plan("launch").freeSupport} for Launch, ${plan("business").freeSupport} for Business, ${plan("store").freeSupport} for Online Store and ${plan("app").freeSupport} for apps and web apps. After that, the optional Care plan covers updates, backups, monitoring, security scans, SEO, Google Business Profile, listings and social profile upkeep, and up to 3 hours of changes every month. The Web + App Suites include ${plan("secure-starter").freeSupport?.replace(" months", "")}–${plan("secure-enterprise").freeSupport} of free support, then optional Suite Care. Both are month to month, so you can stop any time.`
  },
  {
    q: "Do you work with agencies under their brand?",
    a: "Yes. I work white-label on your client projects, like a member of your team: your brand, your client, and I stay in the background. The easiest start is one small paid task from your backlog.",
  },
  {
    q: "Can I hire you as a dedicated developer?",
    a: "Yes. If you need someone on your team regularly, I can work as your dedicated developer on an agreed schedule, on your websites, apps and tools. Tell me how much help you need and we agree the details and the price before we start.",
  },
  {
    q: "Can we start with something small?",
    a: "Yes. Agencies can start with one small paid task. Businesses can ask for a free mockup of their homepage or online store, using their own products, in 3–4 working hours.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function projectsForService(service: Service): Project[] {
  return service.projects.map((slug) => {
    const project = profile.projects.find((p) => p.slug === slug);
    // Fail the build on a typo rather than silently dropping proof from the page.
    if (!project) throw new Error(`Service "${service.slug}" references unknown project "${slug}"`);
    return project;
  });
}

/** The pricing plans that fit a service, in the order listed on the service. */
export function plansForService(service: Service) {
  return service.plans.map(plan);
}

/** The service a project best demonstrates, for linking case studies to their service page. */
export function serviceForProject(project: Project): Service {
  const listed = services.find((s) => s.projects.includes(project.slug));
  if (listed) return listed;
  const slug = /Android|Mobile/.test(project.category)
    ? "mobile-app-development"
    : project.category === "WordPress"
      ? "wordpress-development"
      : ({ "web-apps": "web-app-development", ecommerce: "ecommerce-development" } as Record<string, string>)[categoryOf(project).slug] ??
        "website-development";
  return getService(slug)!;
}
