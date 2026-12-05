import type { Article } from "../articles";

/** Build stories, batch 1 (part B). Facts come from each project's own records. */
export const batch1b: Article[] = [
  {
    slug: "redesigning-a-163-screen-saas-dashboard",
    title: "Redesigning a 163-screen dashboard without losing anyone's work",
    metaTitle: "Redesigning a 163-Screen SaaS Dashboard in React",
    description:
      "How the GigResource client dashboard was redesigned as a working React prototype: design tokens, two structural directions and before-and-after boards.",
    published: "2026-12-05",
    project: "gigresource-dashboard",
    services: ["web-app-development"],
    tags: ["React", "TypeScript", "Design system", "UX", "SaaS"],
    intro:
      "GigResource connects event organisers with professionals. Its client dashboard had grown screen by screen into something cluttered: 27 menu destinations, inconsistent pages and important actions buried. The brief was to redesign it without breaking how people already work.",
    sections: [
      {
        heading: "Two directions, one design system",
        body: [
          "Instead of one big bet, I built two directions on the same design system. Copy A keeps every existing page and menu item and restyles them consistently. Copy B is built around what clients actually need: 11 menu destinations instead of 27, a launchpad dashboard and related tools grouped into hubs, with every record and URL still reachable.",
        ],
      },
      {
        heading: "A prototype, not just pictures",
        body: [
          "The redesign is a working React and TypeScript app built with Vite, so the client could click through real flows rather than judge static mockups. It covers:",
          {
            list: [
              "Design tokens for colour, type, spacing, radius and elevation, with role themes",
              "A sidebar that switches between expanded, rail and drawer modes by screen size",
              "Component and sidebar state boards for the developers who build it",
              "Before-and-after comparisons for all 163 screens",
            ],
          },
        ],
      },
      {
        heading: "Built for handoff",
        body: [
          "Content comes from a single data file captured from the live account, links keep their real paths for developers, and the prototype never calls the live API. The public preview hides the shared demo login and tells search engines not to index it.",
        ],
      },
    ],
    takeaway:
      "When a product has grown messy, a working prototype gets decisions made faster than any slide deck. If your SaaS needs a redesign that respects existing users, I can design and build it. See the prototype at gigresource-dashboard-redesign.vercel.app.",
  },
  {
    slug: "figma-to-shopify-theme-ayurvedic-brand",
    title: "From Figma to a Shopify theme the client can edit without code",
    metaTitle: "Building a Custom Shopify Theme from a Figma Design",
    description:
      "How Vedic Kaya's Figma design became a custom Shopify theme, with every section, image and price style editable in the theme editor on desktop and mobile.",
    published: "2026-12-05",
    project: "vedic-kaya",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "Figma", "Theme development", "Wellness"],
    intro:
      "Vedic Kaya is an Ayurvedic wellness brand with juices, supplements and hair and skin care. It had a finished Figma design and needed it built as a Shopify theme that its own team could run, without calling a developer for every banner change.",
    sections: [
      {
        heading: "Match the design, section by section",
        body: [
          "I built the theme as custom sections that mirror the Figma file: the forest hero, a scrolling promise ticker, collections, a wellness bundle offer, product cards, a hair-oil promotion, reviews and the footer. Desktop and mobile were checked against the design with screenshots of each page.",
        ],
      },
      {
        heading: "Editable everything",
        body: [
          "The real work in a client theme is control. Every Vedic Kaya section has appearance settings, so the team can change without code:",
          {
            list: [
              "Text sizes for desktop and mobile, heading weight and style",
              "Colours, spacing, image fit and card layouts",
              "Product cards with their own rating and button controls, using real Shopify product data",
              "Separate desktop and mobile price sizes and colour",
            ],
          },
          "Entering 0 in an optional field restores the original design value, so experimenting is safe.",
        ],
      },
      {
        heading: "Handed over properly",
        body: [
          "The theme was delivered as a draft for review, with a quick-start guide and a store-management guide written in plain language, so publishing is the client's decision.",
        ],
      },
    ],
    takeaway:
      "A beautiful theme the team can't edit becomes a bottleneck. If you have a design and want a Shopify store your team can run itself, I can build it to match and keep it editable.",
  },
  {
    slug: "bollywood-party-game-phone-and-tv",
    title: "Scene & Song: a party game where the TV shows the clue and your phone runs the show",
    metaTitle: "Building a Phone + TV Bollywood Party Game in PHP",
    description:
      "How Scene & Song links a host's phone to a TV screen with a shareable room link, for emoji movie clues and fill-in-the-lyrics rounds. Built in PHP.",
    published: "2026-12-05",
    project: "scene-and-song",
    services: ["web-app-development"],
    tags: ["PHP", "JavaScript", "Game", "Second screen", "Side project"],
    intro:
      "Party quizzes usually mean everyone squinting at one phone. I wanted something better for a living room: the TV shows the puzzle, the host controls it from their phone, and nobody has to install an app. Scene & Song is that game.",
    sections: [
      {
        heading: "Two screens, one room",
        body: [
          "The host starts a room on their phone and gets a receiver link to open on the TV or laptop. The receiver shows only the clue, so the answers stay on the host's device until they choose to reveal them on the big screen.",
        ],
      },
      {
        heading: "Two games to start",
        body: [
          {
            list: [
              "Guess the movie: decode a Bollywood film from a string of emojis",
              "Fill in the lyrics: a few words disappear from each passage",
            ],
          },
          "Hosts can add their own rounds, a movie answer with its emoji clue or a lyric passage they're allowed to use, and switch games at any time from the host controls.",
        ],
      },
      {
        heading: "Small and fast on purpose",
        body: [
          "It's server-rendered PHP with a small vanilla JavaScript layer and no framework, so it loads quickly on any TV browser. The friendly error messages matter too: if the room can't be reached or a round is incomplete, the game says exactly what to do next.",
        ],
      },
    ],
    takeaway:
      "Interactive experiences don't need heavy apps. If you want a quiz, game or second-screen experience for events or marketing, I can build one that works in any browser. Play it at scene-and-song.vercel.app.",
  },
  {
    slug: "bilingual-interior-design-portfolio-wordpress",
    title: "Letting the work speak: a bilingual portfolio site for an interior-design studio",
    metaTitle: "A Bilingual English/Chinese Interior Design Website",
    description:
      "How Hype Associates got an image-led WordPress site in English and Chinese, refined through ten rounds of feedback, with an editing tutorial at handover.",
    published: "2026-12-05",
    project: "hype-associates",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "Elementor", "Bilingual", "Interior design", "Portfolio"],
    intro:
      "Interior designers sell with images. Hype Associates wanted a website where its projects do the talking, readable by clients in English and Chinese, and polished down to the last pixel.",
    sections: [
      {
        heading: "Image first",
        body: [
          "The site is built in WordPress and Elementor around the projects: an always-running project carousel, large photography and restrained typography that stays out of the way. Pages lead with images and keep text short.",
        ],
      },
      {
        heading: "Two languages, one site",
        body: [
          "A language switch moves between English and Chinese versions of every page. Contact options fit both audiences, including a WeChat QR pop-up and links to Instagram and Xiaohongshu.",
        ],
      },
      {
        heading: "Ten rounds of detail",
        body: [
          "The client reviewed the site in ten rounds of written feedback. Typical requests were small but visible:",
          {
            list: [
              "Change italic text to regular bold on the About page",
              "Even out icon spacing and match icon sizes",
              "Connect and centre the lines on the Projects page",
              "Centre the WeChat QR code and give it a border",
            ],
          },
          "Every round was fixed and checked. At handover, the client received a video tutorial showing how to edit pages and projects in WordPress.",
        ],
      },
    ],
    takeaway:
      "For creative studios, the details are the brand. If you need a portfolio site in more than one language, and a developer who will sweat the small things, let's talk.",
  },
  {
    slug: "bilingual-b2b-catalogue-wiring-harness-manufacturer",
    title: "Winning OEM buyers in two languages: NovaCable's catalogue migration",
    metaTitle: "Bilingual B2B Product Catalogue Migration in WordPress",
    description:
      "How 50 cable products became 100 bilingual WordPress records for NovaCable, with editable spec panels, category order kept and a custom-cable enquiry form.",
    published: "2026-12-05",
    project: "novacable",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "B2B", "Bilingual", "Manufacturing", "Catalogue migration"],
    intro:
      "NovaCable makes diagnostic cables and wiring harnesses, including OBD2 and J1939 cables, for OEM and ODM buyers. Its site needed English and Chinese homepages the team could edit, and a full product catalogue moved over from another site.",
    sections: [
      {
        heading: "Homepages the client edits",
        body: [
          "I built a custom WordPress theme with English and Chinese homepages made from native WordPress blocks, not page-builder code, so the team can change text, images and sections in the normal editor. An editing guide explains every block.",
        ],
      },
      {
        heading: "50 products, 100 records",
        body: [
          "All 50 source product pages were copied into the site in English and Chinese, for 100 published product records with linked translations. Products kept their category order across heavy truck, J1939/J1708 and J1962 OBD2 cables, and items without a source category were assigned by connector type.",
          "Each product has an editable details panel for:",
          { list: ["Model and key points", "Specifications and applications", "PDF downloads and certifications", "FAQs and a photo gallery"] },
        ],
      },
      {
        heading: "Built for enquiries",
        body: [
          "B2B buyers rarely buy from a cart; they ask for a quote. A custom-cable enquiry form lets them describe the cable they need. A full backup was taken before migration, so every change could be undone.",
        ],
      },
    ],
    takeaway:
      "Manufacturers win export buyers with clear specs in the buyer's language. If you need a bilingual B2B catalogue that your team can maintain, I can build or migrate it.",
  },
  {
    slug: "explaining-mxene-materials-nextjs-b2b-site",
    title: "Explaining MXenes to buyers: a Next.js site for an advanced-materials company",
    metaTitle: "A Next.js Website That Explains Advanced Materials",
    description:
      "How Yunjing Technology's Next.js site turns MAX phases and MXenes into a clear story for industrial buyers, with a product library and a bilingual switch.",
    published: "2026-12-05",
    project: "yunjing-technology",
    services: ["website-development"],
    tags: ["Next.js", "React", "TypeScript", "B2B", "Science communication"],
    intro:
      "Yunjing Technology, based in Jinan, China, produces MAX phases, MXenes and advanced energy materials. Its buyers are researchers and industrial teams, and the challenge was to explain unfamiliar two-dimensional materials clearly enough that they start an inquiry.",
    sections: [
      {
        heading: "Tell the science as a story",
        body: [
          "The homepage walks from bulk material to two-dimensional sheets. A visual explains the key idea: MAX phases are layered precursors, and selective etching removes one layer of atoms to reveal MXenes, conductive sheets with tunable surfaces. Real microscopy from the client's catalogue backs up each claim.",
        ],
      },
      {
        heading: "A product library buyers can filter",
        body: [
          "The library groups products into MAX phases, MXenes and energy materials, and each card shows the formulas a specialist looks for:",
          {
            list: [
              "MAX phase series: 211, 312, 413 and high-entropy precursors",
              "MXene series: accordion-like, terminated and high-entropy MXenes",
              "Energy materials: conductive paste, silicon-based anodes and ultrathin lithium",
            ],
          },
          "Every section leads to one action: start a material inquiry or discuss a technical requirement.",
        ],
      },
      {
        heading: "Fast, light and bilingual",
        body: [
          "Built with Next.js, React and TypeScript, the site renders statically and uses lightweight CSS motion instead of heavy libraries. A language switch serves Chinese-speaking visitors.",
        ],
      },
    ],
    takeaway:
      "Technical companies lose buyers when their site reads like a research paper. If your product is hard to explain, I can design a site that makes it clear and drives enquiries. Visit yunjing-technology.vercel.app.",
  },
  {
    slug: "b2b-product-catalogue-rfq-builder",
    title: "From product manual to quote request: ZhenYang Electric's B2B catalogue",
    metaTitle: "A B2B Product Catalogue with a Multi-Item RFQ Builder",
    description:
      "How ZhenYang Electric's catalogue lets buyers search, set quantities and send one quote request for many products, built as a fast static site.",
    published: "2026-12-05",
    project: "zhenyang-electric",
    services: ["website-development"],
    tags: ["HTML", "CSS", "JavaScript", "B2B", "Manufacturing"],
    intro:
      "Hebei Zhenyang Electric makes electrical safety hardware: grounding systems, insulated tools, safety storage and protection equipment. Procurement buyers usually need many items at once, so the site had to make a multi-product quote request easy.",
    sections: [
      {
        heading: "A catalogue built from the manual",
        body: [
          "The product catalogue is searchable and filterable, using photography from the client's own product manual, and the complete manual is one click away for buyers who want every detail. Quick-view dialogs show a product without leaving the list.",
        ],
      },
      {
        heading: "Quotes for many items at once",
        body: [
          {
            list: [
              "Quantity controls on every product card",
              "A multi-item quote request that is saved as the buyer browses",
              "A procurement planner for working out quantities",
            ],
          },
          "A buyer can collect everything for a project and send one request, the way real B2B purchasing works.",
        ],
      },
      {
        heading: "Static, fast and secure",
        body: [
          "The site is plain HTML, CSS and JavaScript, hosted on Vercel with security headers. It uses a reusable SVG icon system, motion written in code and full reduced-motion support, so it stays fast and accessible.",
        ],
      },
    ],
    takeaway:
      "B2B buyers want to collect products and ask for a price, not check out one item at a time. If you sell to trade buyers, I can turn your catalogue into a site that collects real quote requests. Visit zhenyang-electric.vercel.app.",
  },
];
