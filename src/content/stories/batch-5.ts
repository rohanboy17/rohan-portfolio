import type { Article } from "../articles";

/** Build stories, batch 5. Facts come from each project's READMEs, source data and live pages. */
export const batch5: Article[] = [
  {
    slug: "fintech-payments-homepage-concept-framework-free",
    title: "A fintech homepage concept that feels as fast as the payments behind it",
    metaTitle: "A Fintech Payments Homepage Concept, Framework-Free",
    description:
      "How the Evonet concept gives an Asia-Pacific payments company a premium, interactive homepage in plain HTML, CSS and JavaScript, ready for Webflow.",
    published: "2026-12-05",
    project: "evonet",
    services: ["website-development"],
    tags: ["HTML", "CSS", "JavaScript", "Fintech", "Concept"],
    intro:
      "Evonet is a payments platform for businesses selling across Asia-Pacific. Its homepage didn't feel as modern as the product behind it. The client shared a video of the interaction style they wanted, and this concept brings that feel to Evonet's own identity.",
    sections: [
      {
        heading: "Show the product working",
        body: [
          "The hero doesn't just describe payments; it shows them. A live-style dashboard card displays acceptance rates, volume and an approved payment being smart-routed, next to a strip of supported methods: cards, wallets, bank transfers, real-time payments and payouts. Visitors understand the product before they scroll.",
        ],
      },
      {
        heading: "Premium, without a framework",
        body: [
          "It's original HTML, CSS and JavaScript with no external runtime dependencies. That keeps it fast and makes it straightforward to rebuild or embed in Webflow.",
        ],
      },
      {
        heading: "A clear list before launch",
        body: [
          "The concept ships with an honest checklist:",
          {
            list: [
              "Replace the dashboard figures and coverage copy with approved business data",
              "Add the real sales email and WhatsApp number",
              "Connect the language selector to Webflow's localisation",
              "Link the navigation, login, documentation and legal pages",
            ],
          },
        ],
      },
    ],
    takeaway:
      "In fintech, the homepage has to feel as reliable as the product. If your site undersells your platform, I can design and build a better first impression. See the concept at evonet.vercel.app.",
  },
  {
    slug: "pgdm-institute-admissions-website-react",
    title: "An admissions site that explains a Learn & Earn PGDM to working learners",
    metaTitle: "An Admissions Website for a PGDM Institute in React",
    description:
      "How the Aravali Institute site explains a work-integrated PGDM step by step, with courses, faculty and placements, and Apply buttons on every page.",
    published: "2026-12-05",
    project: "aravali-institute",
    services: ["website-development"],
    tags: ["React", "Vite", "Education", "Admissions", "Lead generation"],
    intro:
      "Aravali is a Bangalore institute offering a fast-track PGDM built around a Learn & Earn model: most of the time at work, the rest in weekend classes. Working learners considering it have one question: how would this fit into my life and career?",
    sections: [
      {
        heading: "The programme, step by step",
        body: [
          "A career-journey section lays out the Learn & Earn model step by step. The split, mostly work exposure with some classroom learning, is explained up front, because it's what makes the programme different.",
        ],
      },
      {
        heading: "Everything an applicant checks",
        body: [
          {
            list: [
              "About, the institute's philosophy, and its courses and programmes",
              "Faculty profiles",
              "Centres, in a dropdown menu",
              "Placements and contact details",
            ],
          },
          "Apply Now and Download Brochure buttons appear on every page, so a visitor who is ready never has to look for them.",
        ],
      },
      {
        heading: "Built in React",
        body: [
          "It's a React and Vite front end, quick to load and easy to extend with new courses or centres. The code is public on GitHub.",
        ],
      },
    ],
    takeaway:
      "Education sites convert when they answer an applicant's real questions in order. If you run an institute or course, I can build a site that turns visits into applications. See it at training-institute-frontend.vercel.app.",
  },
  {
    slug: "woocommerce-tile-catalogue-import-from-pdf",
    title: "Turning two PDF tile catalogues into 135 WooCommerce products",
    metaTitle: "Importing PDF Tile Catalogues into WooCommerce",
    description:
      "How Rockstone Luxe imported 135 tile products and 440 variants from two PDF catalogues into WooCommerce, with every image matched and every gap flagged.",
    published: "2026-12-05",
    project: "rockstone-luxe",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Product import", "Custom theme", "Building materials"],
    intro:
      "Rockstone sells luxury building materials for bathrooms, kitchens and interiors. Its new products arrived as two 2026 PDF catalogues, porcelain mosaics and wood-look tiles. They had to become a real WooCommerce catalogue inside a theme that felt as premium as the materials.",
    sections: [
      {
        heading: "From PDF to products",
        body: [
          {
            list: [
              "135 products: 31 porcelain mosaics with variants, 24 large-format porcelain and 80 wood-look tiles",
              "440 porcelain variants, each with its own image, and no unmatched images",
              "An import that runs in small, repeatable batches, so it finishes even on ordinary shared hosting",
              "Existing protected categories left untouched",
            ],
          },
        ],
      },
      {
        heading: "Flag the gaps, don't fill them",
        body: [
          "Catalogues have mistakes. The import's audit notes them: a model number that was a typo, not a separate product; a missing photo replaced with a temporary visual from the same page; and sizes with no packing data in the source. The client sees exactly what still needs confirming.",
        ],
      },
      {
        heading: "Pages customers rely on",
        body: [
          "The Rockstone Luxe theme adds editable pages for delivery and returns, guarantees, bespoke service, FAQs and legal policies, plus working forms to track an order, register a guarantee and make a bespoke enquiry. FAQ accordions are accessible, and motion respects reduced-motion settings.",
        ],
      },
    ],
    takeaway:
      "Getting a supplier's catalogue online accurately is half the work of a store. If your products are stuck in PDFs, I can import them carefully and show you what needs checking.",
  },
  {
    slug: "ngo-website-react-causes-donations",
    title: "A clear, trustworthy website for an education charity",
    metaTitle: "An NGO Website in React for Causes and Donations",
    description:
      "How the HelpingHands NGO site organises its causes, programmes and news so donors and volunteers understand the work, with a donate button always in reach.",
    published: "2026-12-05",
    project: "helpinghands-ngo",
    services: ["website-development"],
    tags: ["React", "Vite", "Non-profit", "Donations", "Accessibility"],
    intro:
      "HelpingHands is a non-profit focused on education for children and support for their communities. Donors and volunteers give to work they understand and trust, so the site had to explain what the charity does clearly, then make giving easy.",
    sections: [
      {
        heading: "Organised around the work",
        body: [
          "The home page opens with the mission, education for every child, then sets out four areas of focus: water and sanitation, health and wellness, social growth, and education and skills. Below that, three causes explain specific initiatives: education for children, community development and child welfare.",
        ],
      },
      {
        heading: "A path for every visitor",
        body: [
          {
            list: [
              "About: who the organisation is and what it believes",
              "Programmes: what it runs and for whom",
              "News: what's happened recently, which builds trust over time",
              "Donate: in the header and the hero, always one click away",
            ],
          },
        ],
      },
      {
        heading: "Simple to keep running",
        body: [
          "It's a responsive React and Vite site with no heavy dependencies, so it loads quickly on phones and is easy to update. The code is public on GitHub.",
        ],
      },
    ],
    takeaway:
      "Charities earn support by being clear about their work. If you run a non-profit, I can build a site that explains your impact and makes giving simple. See it at ngo-website2.vercel.app.",
  },
  {
    slug: "figma-to-react-ecommerce-homepage",
    title: "From Figma to a working React storefront, breakpoint by breakpoint",
    metaTitle: "Building an E-commerce Homepage from Figma in React",
    description:
      "How the Eco-Mart assignment turned a full e-commerce homepage design from Figma into a responsive React and Bootstrap front end with live sale timers.",
    published: "2026-12-05",
    project: "eco-mart",
    services: ["ecommerce-development", "website-development"],
    tags: ["React", "Vite", "Bootstrap 5", "Figma", "Responsive design"],
    intro:
      "Eco-Mart was a hiring assignment: take a complete e-commerce homepage design from Figma and turn it into a responsive, working front end. The test was simple to state and hard to pass: match the design at every screen size.",
    sections: [
      {
        heading: "What's on the page",
        body: [
          {
            list: [
              "A flash-sales row with a live countdown in days, hours, minutes and seconds",
              "Browse-by-category, best sellers and an explore-our-products grid",
              "Discount badges, original and sale prices, and ratings on product cards",
              "A side menu of departments and a service strip for delivery and support",
            ],
          },
        ],
      },
      {
        heading: "Faithful at every size",
        body: [
          "A design file shows one width. The real work was deciding how each section should reflow for tablets and phones without losing the design's look. It's built in React and Vite with Bootstrap 5 and Bootstrap Icons, so the grid adapts cleanly.",
        ],
      },
      {
        heading: "Credit where it's due",
        body: [
          "The layout is based on the Figma Community file 'Full E Commerce Website UI UX Design' by MD Rimel, shared under a CC BY 4.0 licence, and the README credits it. Product names belong to their owners.",
        ],
      },
    ],
    takeaway:
      "If you have a Figma design, I can turn it into a fast, responsive front end that matches it at every size. See it at eco-mart-storefront.vercel.app.",
  },
  {
    slug: "b2b-poultry-supplier-website-react-express",
    title: "A B2B website for a poultry supplier that hotels and caterers can trust",
    metaTitle: "A B2B Food Supplier Website in React and Express",
    description:
      "How Rupashi Enterprise's full-stack site presents a Kolkata poultry supplier to hotels, restaurants and caterers, with products, quality and a quote form.",
    published: "2026-12-05",
    project: "rupashi-enterprise",
    services: ["website-development", "web-app-development"],
    tags: ["React", "Express", "PHP", "B2B", "Food supply"],
    intro:
      "Rupashi Enterprise supplies boneless chicken and poultry to hotels, restaurants and caterers in Kolkata. Kitchen buyers care about hygiene, consistency and reliable delivery, so the site had to answer those questions and make ordering in bulk easy to start.",
    sections: [
      {
        heading: "Built around a kitchen buyer's questions",
        body: [
          {
            list: [
              "Products: what's supplied and in what form",
              "Industries: who the supplier serves",
              "Quality: processing, packing and the cold chain",
              "Enquiry: a Request a Quote form for bulk orders",
            ],
          },
        ],
      },
      {
        heading: "A full-stack build",
        body: [
          "The site needed to stay current as products and details changed, so it's dynamic rather than static. I built the React front end with Express and PHP on the back, and handled deployment end to end, from the first release to keeping it running in production.",
        ],
      },
    ],
    takeaway:
      "Food buyers choose suppliers they trust. If you sell to businesses, I can build a site that answers their questions and brings in quote requests. Visit rupashienterprise.vercel.app.",
  },
  {
    slug: "learning-builds-rebuilding-websites-to-practise",
    title: "Learning builds: what rebuilding five websites from scratch taught me",
    metaTitle: "Learning Builds: Rebuilding Five Websites from Scratch",
    description:
      "Five practice rebuilds, from a membership page to a PHP lyrics directory, and the front-end lessons each one taught about layout, speed and mobile use.",
    published: "2026-12-05",
    project: "whoop-uae-replica",
    services: ["website-development"],
    tags: ["Practice", "HTML", "CSS", "JavaScript", "PHP"],
    intro:
      "Alongside client work, I rebuild existing websites from scratch as practice. Each one is written independently, without copying the original's code, and labelled as a replica in my portfolio. None is affiliated with the original brand. Here's what five of them taught me.",
    sections: [
      {
        heading: "A membership page: comparison tables on phones",
        body: [
          "Rebuilding WHOOP's UAE membership page meant recreating its plan comparison, carousels and hero video. The lesson was mobile: a wide comparison table is unusable on a phone, so I added plan selectors that make the comparison usable on a small screen.",
        ],
      },
      {
        heading: "A clinic theme: fast without dependencies",
        body: [
          "The Aestetika rebuild is a dependency-free static site with self-hosted fonts, an SVG icon sprite and structured data. Removing every external library showed how much speed a theme loses to code it doesn't need.",
        ],
      },
      {
        heading: "A lyrics directory: structure at scale",
        body: [
          "FilmyQuotes is a large Hindi film dialogue and lyrics directory. Rebuilding it in plain PHP, with movie, star and song directories, search, quizzes, light and dark themes and a mobile drawer, was practice in organising a big content site so visitors never get lost.",
        ],
      },
      {
        heading: "Two agency templates: motion with restraint",
        body: [
          "Rebuilding the Ewebot SEO-agency landing page and the Plexify agency template, with mega menus, counters and animated sections, showed where motion helps and where it just slows a page down.",
        ],
      },
    ],
    takeaway:
      "Every rebuild makes client work faster and cleaner. If you want a site built with that care, see my client projects or get a free quote.",
  },
];
