import type { Article } from "../articles";

/** Build stories, batch 2 (part B). Facts come from each project's handoff notes, READMEs and live pages. */
export const batch2b: Article[] = [
  {
    slug: "esports-tournament-platform-anti-cheat-nextjs-firebase",
    title: "Stopping fake results: an eSports tournament platform with three-step verification",
    metaTitle: "An Anti-Cheat eSports Tournament Platform in Next.js",
    description:
      "How GameArena stops fake tournament results with a player, manager and admin approval chain before winnings reach a wallet. Next.js and Firebase.",
    published: "2026-12-05",
    project: "game-arena",
    services: ["web-app-development"],
    tags: ["Next.js", "Firebase", "Firestore", "Gaming", "Wallet"],
    intro:
      "Skill-based online tournaments have one big weakness: players report their own results, and some will lie to claim a prize. GameArena is built so that no result pays out until two people have checked it.",
    sections: [
      {
        heading: "Three roles, one rule",
        body: [
          "Every user has a role: player, manager or admin. Players join tournaments and submit results. Managers are assigned to specific tournaments and review the results for them. Admins control the whole platform.",
          "A result moves through three states: pending when a player submits it, manager-approved after review, and approved only after an admin's final check. Winnings are credited to the wallet at that last step, never before.",
        ],
      },
      {
        heading: "A wallet players understand",
        body: [
          {
            list: [
              "UPI deposits and withdrawals, handled manually for safety",
              "Tournament entry and winnings in one balance",
              "Referral codes that earn a bonus",
            ],
          },
        ],
      },
      {
        heading: "The stack",
        body: [
          "It's built with Next.js and Tailwind CSS on Firebase: Authentication for sign-in, Firestore for data and Storage for uploads, with security rules that limit who can read and write each record. It deploys free on Vercel. The platform states clearly that it's skill-based, not gambling, and isn't affiliated with any game publisher.",
        ],
      },
    ],
    takeaway:
      "Any platform that pays people out needs a verification step it can trust. If you're building a marketplace, contest or rewards app, I can design the approval workflow and the wallet behind it. See it at game-arena-amber.vercel.app.",
  },
  {
    slug: "spa-directory-wordpress-listing-seo",
    title: "Fixing a spa directory's listings, pricing and SEO in one pass",
    metaTitle: "Spa Directory SEO: 27 Listings Fixed in WordPress",
    description:
      "How Book Spa's city search was fixed, its free listing stopped charging, and all 27 spa listings got unique titles, H1s and local-business structured data.",
    published: "2026-12-05",
    project: "book-spa",
    services: ["wordpress-development"],
    tags: ["WordPress", "Local SEO", "Directory", "Structured data", "WooCommerce"],
    intro:
      "Book Spa is a directory that helps people in Indian cities find genuine spas near them, and helps spa owners get listed and advertise. A set of client corrections turned into a broader clean-up of search, pricing and SEO.",
    sections: [
      {
        heading: "City search that returns every spa",
        body: [
          "The Kolkata city link returned zero results even though spas were listed there. The cause was in the directory theme: it always filtered by a price field, which excluded new 'price on call' listings. A small must-use plugin removes that filter for normal sorting, without changing any listing. Kolkata now shows all its spas, and every city archive was checked page by page.",
        ],
      },
      {
        heading: "A free plan that is actually free",
        body: [
          "The Basic listing card said Free, but the WooCommerce product behind it still charged ₹12,000. I corrected the product and verified the real cart and checkout showed a zero total, then emptied the test cart without placing an order. The Premium plan stayed unchanged.",
        ],
      },
      {
        heading: "SEO on every listing",
        body: [
          "All 27 published spa listings were audited and updated:",
          {
            list: [
              "Unique meta descriptions: from 0 to 27",
              "One H1 per page: from 0 to 27",
              "Day spa, webpage and breadcrumb structured data on all 27",
              "City-specific titles and a link from each listing to its city page",
              "Captions on all 70 venue photos, with lazy loading after the first",
            ],
          },
          "Google's Rich Results Test then read a sample listing successfully, detecting valid breadcrumb and local-business items.",
        ],
      },
    ],
    takeaway:
      "Directories win local searches one listing at a time. If you run a listing site, I can fix what's broken and make every listing findable. Visit book-spa.com.",
  },
  {
    slug: "pharmaceutical-packaging-multilingual-wordpress",
    title: "Eight languages and a PageSpeed of 99: a pharmaceutical packaging catalogue",
    metaTitle: "A Fast, Multilingual B2B Catalogue in WordPress",
    description:
      "How HeYu International's custom WordPress theme serves pharma buyers in eight languages, with a three-level catalogue and a PageSpeed score of 99.",
    published: "2026-12-05",
    project: "heyu-international",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "B2B", "Multilingual", "Performance", "Manufacturing"],
    intro:
      "HeYu International makes pharmaceutical glass packaging: vials, ampoules, cartridges and prefilled syringes. Its buyers are pharma companies around the world, so the site had to be fast, multilingual and easy to browse by product type.",
    sections: [
      {
        heading: "A theme with its own widgets",
        body: [
          "Instead of stacking third-party add-ons, I built a custom WordPress theme with its own Elementor widgets for the about-and-stats block, solutions and product cards. The client edits text, images and lists in Elementor, while the code stays lean.",
        ],
      },
      {
        heading: "Built for global buyers",
        body: [
          {
            list: [
              "Eight languages: English, Chinese, Spanish, French, Arabic, Russian, Japanese and Thai",
              "A three-level product catalogue, with cards showing image, description and three key specifications",
              "A Solutions page where buyers browse by application in tabs",
              "A quote form the client edits without code",
            ],
          },
        ],
      },
      {
        heading: "Fast on every device",
        body: [
          "The site scores 99 on PageSpeed on mobile and desktop, helped by browser caching and a lean theme. Category pages were checked at 320, 390, 768 and 1440 pixels with no sideways scrolling, and a written editing guide tells the client where every piece of content lives.",
        ],
      },
    ],
    takeaway:
      "International B2B buyers judge a supplier by how quickly they find the right product in their language. If you export, I can build a fast, multilingual catalogue your team can maintain. Visit heyuinternational.com.",
  },
  {
    slug: "psychiatry-clinic-website-trust-and-clarity",
    title: "Building trust before the first appointment: a psychiatry clinic website",
    metaTitle: "Designing a Calm, Trustworthy Clinic Website",
    description:
      "How NEURON's custom WordPress site explains complex mental-health care in plain language, by condition, age group and service, with a clear way to book.",
    published: "2026-12-05",
    project: "neuron",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "Healthcare", "Custom theme", "Content structure", "Local SEO"],
    intro:
      "NEURON is a neuro-psychiatry practice in Kolkata led by Dr. Bhaskar Mukherjee. People who visit a psychiatrist's website are often anxious and unsure what they need. The site had to feel calm, explain care clearly and make booking easy.",
    sections: [
      {
        heading: "Find yourself in the menu",
        body: [
          "Visitors rarely know clinical terms, so the navigation is organised around what they recognise:",
          {
            list: [
              "Conditions: anxiety, OCD, mood disorders, sleep, autism and ADHD",
              "Who it's for: children, adults and the elderly",
              "Services: ongoing care, telehealth, crisis support and second opinions",
              "Programmes for organisations, such as screenings and employee assistance",
            ],
          },
        ],
      },
      {
        heading: "Honest words build trust",
        body: [
          "The homepage speaks plainly. Instead of claiming to be the 'best', it explains what good care looks like: symptoms understood carefully and a clear medical route when earlier treatment hasn't helped. Every page leads to the same two actions: book an appointment or meet the doctor.",
        ],
      },
      {
        heading: "A custom theme the clinic can grow",
        body: [
          "The site runs on a custom WordPress theme, with sections for the clinic's journey and philosophy, testimonials, resources, a blog, a gallery and FAQs, so the clinic can keep publishing helpful content.",
        ],
      },
    ],
    takeaway:
      "In healthcare, clarity and honesty convert better than bold claims. If you run a clinic or practice, I can build a site that reassures patients and makes booking simple. Visit doctorbhaskarmukherjee.com.",
  },
  {
    slug: "shopify-home-textiles-nfc-product-verification",
    title: "Home textiles on Shopify, with NFC tags that prove a product is genuine",
    metaTitle: "A Shopify Store with NFC Product Verification",
    description:
      "How Marento Home's Shopify store migrated a custom storefront and added an NFC verification page that keeps the manufacturer's API key off the theme.",
    published: "2026-12-05",
    project: "marento-home",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "NFC", "API security", "Home textiles"],
    intro:
      "Marento Home sells premium bedding and home textiles. Its products carry NFC tags, so a customer can tap a phone to check the item is genuine. The store had to move to Shopify without breaking that verification, and without exposing the manufacturer's secret key.",
    sections: [
      {
        heading: "Migrating a custom storefront into Shopify",
        body: [
          "The original storefront was a custom site on Vercel. I migrated its design and interactions into a Shopify section that becomes the home page, using real Shopify products and cart APIs. Until products are added, it shows honest editorial cards instead of pretending a purchase is possible.",
        ],
      },
      {
        heading: "Verification without leaking secrets",
        body: [
          "Each NFC tag opens a permanent verification page on the store, with the product's code filled in. The page asks a small server-side bridge to check the code with the manufacturer. The API key lives only on that server, never in the Shopify theme, where anyone could read it. A short /verify link can redirect to the same page for backwards compatibility.",
        ],
      },
      {
        heading: "Warmer, calmer, more shoppable",
        body: [
          "A UI and UX specification then refined the store:",
          {
            list: [
              "A warm oat background instead of stark white",
              "Sage and slate for dark sections instead of navy and black",
              "Serif headings kept, softer body text for easier reading",
              "A header about 15% shorter, so products appear sooner",
            ],
          },
          "The password protection comes off only when the owner confirms the whole store is ready.",
        ],
      },
    ],
    takeaway:
      "Product authentication builds trust, but only if it's secure. If your products need verification, warranties or anything that talks to another system, I can connect it safely to your store. Visit marento-home.com.",
  },
  {
    slug: "seo-safe-woocommerce-redesign-baseline",
    title: "Redesigning a store without losing its Google rankings",
    metaTitle: "How to Redesign a WooCommerce Store Without Losing SEO",
    description:
      "How a US retailer's WooCommerce store was redesigned for mobile after capturing an SEO baseline, so every URL, title and structured-data block survived.",
    published: "2026-12-05",
    project: "nicki-gunshop",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "SEO", "Redesign", "Mobile", "Elementor"],
    intro:
      "A licensed US retailer's WooCommerce store looked dated and was hard to use on phones. But it already ranked in search, and a careless redesign can wipe out rankings overnight. The rule for this project was simple: change the design, keep the SEO.",
    sections: [
      {
        heading: "Capture the baseline first",
        body: [
          "Before touching anything, I recorded an SEO baseline of the key pages, home, shop, contact, shipping and returns:",
          {
            list: ["URL and page title", "Canonical URL and robots setting", "Main H1 heading", "How many structured-data blocks each page had"],
          },
          "That list became the contract: the redesign had to keep every URL, title, setting and structured-data block unless the client approved a change.",
        ],
      },
      {
        heading: "Redesign for phones",
        body: [
          "With rankings protected, the storefront, catalogue and checkout were redesigned mobile-first in Elementor and WooCommerce: clearer product cards, easier navigation and a checkout that works with a thumb.",
        ],
      },
      {
        heading: "A checklist that lasts",
        body: [
          "The baseline stays the checklist for every later change too, so the store keeps the search visibility it has already earned.",
        ],
      },
    ],
    takeaway:
      "A redesign should never cost you your rankings. If your store needs a new look but already gets search traffic, I'll capture what matters first and protect it through the change.",
  },
];
