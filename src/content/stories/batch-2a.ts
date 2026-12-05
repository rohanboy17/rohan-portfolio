import type { Article } from "../articles";

/** Build stories, batch 2 (part A). Facts come from each project's release notes, QA reports and live pages. */
export const batch2a: Article[] = [
  {
    slug: "us-shipping-container-store-woocommerce-bank-transfer",
    title: "A US container store built release by release: theme, plugin and a checkout clients trust",
    metaTitle: "Building a US Shipping Container Store on WooCommerce",
    description:
      "How Containers Unlimited got a custom WooCommerce store with bank-transfer checkout, clear delivery policies and tested, reversible releases.",
    published: "2026-12-05",
    project: "containers-unlimited",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Custom theme", "Checkout", "Logistics"],
    intro:
      "Containers Unlimited supplies shipping containers and modular buildings across the United States. Its old website couldn't sell online, and container buyers are cautious: they want clear prices, delivery times and a payment process they trust before sending thousands of dollars.",
    sections: [
      {
        heading: "A custom theme and a companion plugin",
        body: [
          "I built a custom WordPress theme for the look and a separate companion plugin for the business rules, so design changes never put checkout logic at risk. Both are versioned: by October 2026 the store ran theme 2.6 and plugin 1.7, each release approved by the client before going live.",
          "The catalogue and content were migrated from the previous site, with specifications, prices and stock kept exactly as supplied.",
        ],
      },
      {
        heading: "A checkout built around bank transfer",
        body: [
          "Most container buyers pay by bank transfer, so checkout was designed for it. The checkout page shows the payment reference and a clear cleared-funds message, while the actual account details appear only on the order-received page and in the customer's confirmation link. That keeps bank details off public pages.",
        ],
      },
      {
        heading: "Policies a buyer can rely on",
        body: [
          "Delivery and refund timings were agreed with the client and then made consistent everywhere they appear, from policy pages and FAQs to product pages and order emails:",
          {
            list: [
              "Flat $450 shipping per order across all 50 states",
              "Processing in 1–4 business days after cleared payment, transit in 4–8 days",
              "Return requests within 21 business days of delivery",
              "Approved refunds processed within 7 days",
            ],
          },
        ],
      },
      {
        heading: "Every release checked and reversible",
        body: [
          "Before any editorial change, I saved a private rollback snapshot. After each release, pages were checked at 320, 390, 768 and 1440 pixels, and test orders were placed and cancelled so the live cart stayed clean.",
        ],
      },
    ],
    takeaway:
      "High-value buyers need certainty before they pay. If your store sells big-ticket items, a careful checkout and consistent policies matter as much as the design. Containers Unlimited is live at containersunlimitedllc.com.",
  },
  {
    slug: "editorial-website-hat-designer-lookbook",
    title: "A website that reads like a lookbook: Shine Li, a Beijing hat designer",
    metaTitle: "An Editorial Lookbook Website for a Fashion Designer",
    description:
      "How Shine Li's website uses art-directed layouts, kinetic type and light motion to present handmade hats like a printed lookbook.",
    published: "2026-12-05",
    project: "shine-li-atelier",
    services: ["website-development"],
    tags: ["Next.js", "Creative frontend", "Fashion", "Motion design", "Editorial"],
    intro:
      "Shine Li is an independent hat designer working from a Beijing atelier since 2012. Each piece starts as a study in character, so a standard product grid felt wrong. The brief was a site that feels like turning the pages of a lookbook.",
    sections: [
      {
        heading: "Pages that feel printed",
        body: [
          "The homepage opens on a single statement, form, feeling, freedom, and a featured piece shown from the front and in profile. Selected forms follow as large, art-directed images with short material notes: silk nylon, paper yarn, a woven body. Text stays short; the hats do the talking.",
        ],
      },
      {
        heading: "Motion with restraint",
        body: [
          "A kinetic marquee of words, feeling, object, emotion, craft, runs between sections like a magazine spread. Every effect is CSS-based and light, so the site stays fast, and nothing moves for visitors who ask their system for less motion.",
        ],
      },
      {
        heading: "Telling the atelier's story",
        body: [
          {
            list: [
              "A short statement of the brand's point of view from its founder",
              "The atelier process: research, craft and finish",
              "Key facts: founded in 2012, 12 new collections and 200+ styles a year",
              "A journal section and an English language switch",
            ],
          },
          "It's built with React on a Next.js-style app router, with a data layer ready for a collection catalogue when the brand wants one.",
        ],
      },
    ],
    takeaway:
      "Luxury and craft brands lose their character in template stores. If your products deserve an editorial presentation, I can design and build a site that feels like your brand. See it at shine-li-atelier.vercel.app.",
  },
  {
    slug: "container-store-nextjs-neon-buy-quote-hybrid",
    title: "Buy, quote or both: a custom container store on Next.js and Postgres",
    metaTitle: "A Next.js Container Store with Buy and Quote Workflows",
    description:
      "How Forge Container Commerce sells containers three ways, buy now, quote only or hybrid, with accounts, live chat and 97–99 Lighthouse scores on mobile.",
    published: "2026-12-05",
    project: "forge-container-commerce",
    services: ["ecommerce-development", "web-app-development"],
    tags: ["Next.js", "PostgreSQL", "E-commerce", "Quotes", "Performance"],
    intro:
      "Some containers are sold at a fixed price, some only on quotation, and some both ways. Standard store themes assume everything has a cart button. Forge Container Commerce was built from scratch around how containers are actually sold.",
    sections: [
      {
        heading: "Three ways to sell",
        body: [
          "Every product has a sale mode: buy now, quote only or hybrid. The cart is saved in the browser, but prices, stock and sale modes are checked again on the server, so a buyer can never check out something that should be quoted.",
          "The quotation workflow collects what a delivery really needs, including site access and delivery details, and gives each quote a tracked reference linked to the customer's account.",
        ],
      },
      {
        heading: "A full store, not a demo",
        body: [
          {
            list: [
              "Accounts with secure sessions, order history and linked quotes",
              "US checkout with pro forma invoice orders, and Stripe ready for live keys",
              "Native live chat stored in Postgres, with admin replies",
              "Admin controls for orders, quotes and inventory",
              "Predictive search, filters and structured product data",
            ],
          },
        ],
      },
      {
        heading: "Fast, safe and tested",
        body: [
          "The storefront runs on Next.js and Neon Postgres on Vercel. Security is built in: input validation, password hashing, rate limiting, honeypots and same-origin checks. In production testing on mobile, Lighthouse scored 97–99 for performance and 100 for accessibility, best practices and SEO on the home, catalogue and product pages.",
          "A matching WordPress theme and WooCommerce plugin share the same design, so the client can choose a traditional WordPress setup later.",
        ],
      },
    ],
    takeaway:
      "When your sales process doesn't fit a standard cart, build the store around the process. If you sell by price and by quote, I can build a store that handles both. See it at forge-container-commerce.vercel.app.",
  },
  {
    slug: "wine-bottle-packaging-catalogue-technical-drawings",
    title: "Selling glass by the specification: Global Wine Bottles' catalogue redesign",
    metaTitle: "A WooCommerce Catalogue Built Around Product Specs",
    description:
      "How Global Wine Bottles' store helps wine, spirits and olive-oil producers find the right bottle by shape, size and technical drawing.",
    published: "2026-12-05",
    project: "global-wine-bottles",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "B2B", "Packaging", "Catalogue", "Mobile"],
    intro:
      "Global Wine Bottles supplies bottles, corks, capsules and complete packaging to wine, spirits, beer and olive-oil producers. Producers don't buy on looks; they buy on dimensions. The old store was hard to browse and broke on phones.",
    sections: [
      {
        heading: "Browse the way producers think",
        body: [
          "The catalogue is organised by shape and use: Bordeaux and claret, Burgundy, specialty, spirits, beer and olive oil, plus corks and capsules. I wrote custom category JavaScript so producers can move between collections quickly, with product counts on each.",
        ],
      },
      {
        heading: "The drawing, not just the price",
        body: [
          "Every bottle is published with its full dimensional specification, height, base diameter, punt and finish, and its technical drawing downloads from the product page. A producer can check fit with their filling line before asking for a price.",
        ],
      },
      {
        heading: "Quotes and mobile fixes",
        body: [
          {
            list: [
              "Request-a-quote calls to action across the catalogue, since most orders are by volume",
              "A WooCommerce functions add-on for the catalogue changes, kept separate from the theme",
              "Mobile layout fixes across the site, so producers can browse on the winery floor",
            ],
          },
        ],
      },
    ],
    takeaway:
      "For technical products, the specification is the sales pitch. If your buyers compare dimensions before they buy, I can build a catalogue that puts the specs first. Visit globalwinebottles.com.",
  },
  {
    slug: "vending-machine-store-woocommerce-new-refurbished",
    title: "Helping operators buy vending machines online: new, used and refurbished",
    metaTitle: "A WooCommerce Store for New and Refurbished Machines",
    description:
      "How Fresh Vending Machines organises hundreds of machines by type, condition and parts, with warranty and delivery promises up front, on WooCommerce.",
    published: "2026-12-05",
    project: "fresh-vending-machines",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "Elementor", "E-commerce", "Used equipment", "US retail"],
    intro:
      "Fresh Vending Machines sells new, used and refurbished vending machines to operators across the US. A machine is an investment, so buyers want to compare condition and price quickly and know it will arrive working.",
    sections: [
      {
        heading: "Shop by type, condition and parts",
        body: [
          "The store is organised the way operators shop: snack, soda and drink, combo and cold-food machines; new or used and refurbished; and a separate parts section for coin mechanisms and spares. Category tiles show live stock counts, with hundreds of machines in stock.",
        ],
      },
      {
        heading: "Answer the worries first",
        body: [
          "The promises that matter are at the top of every page: a warranty on every machine, free curbside delivery on larger orders, nationwide shipping and real people on the phone during business hours. Verified customer reviews back them up.",
        ],
      },
      {
        heading: "Built to be easy to run",
        body: [
          {
            list: [
              "A custom Hello Elementor child theme, so the team edits pages in Elementor",
              "A streamlined checkout",
              "Product cards with condition, price and add to cart, so buying is quick",
            ],
          },
        ],
      },
    ],
    takeaway:
      "When you sell used or refurbished equipment, trust sells the machine. If you need a store that puts condition, warranty and delivery up front, let's talk. Visit freshvendingmachines.com.",
  },
  {
    slug: "drone-controller-product-launch-woocommerce",
    title: "Launching a radio controller online: turning a 21-page brief into a store",
    metaTitle: "Building a Product Launch Store for an FPV Brand",
    description:
      "How the TBD EAGLET controller launch went from a 21-page design brief to a WooCommerce store with product stories, shell options and a launch list.",
    published: "2026-12-05",
    project: "tbd-drone",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "Product launch", "Hardware", "WordPress", "Design brief"],
    intro:
      "TBD makes FPV radio controllers. For the launch of its compact EAGLET controller, the brand supplied a detailed design brief and a reference video, and needed a WooCommerce store that makes a technical product feel premium and easy to buy.",
    sections: [
      {
        heading: "Read the whole brief first",
        body: [
          "Before building, I reviewed all 21 pages of the brief, 114 paragraphs and 32 visuals, watched the reference video and measured the reference layouts it pointed to. I also audited the existing WordPress and WooCommerce setup, so the plan kept everything that already worked.",
        ],
      },
      {
        heading: "A homepage in ten modules",
        body: [
          "The homepage was rebuilt as the ten modules defined in the brief, in the exact order: hero, product stories, specification highlights and buy panels. The product page explains what matters to pilots in plain terms:",
          {
            list: [
              "Selectable 2.4 GHz or 915 MHz ExpressLRS and up to 1 W output",
              "A colour touchscreen, dual batteries and fast charging",
              "Upper-shell colour options shown as variants",
            ],
          },
        ],
      },
      {
        heading: "Launch-ready details",
        body: [
          "The header gained a centred brand mark, account link and mini-cart; the footer an editable launch-list sign-up form. A new palette and type scale were applied site-wide with consistent sizes on laptop and desktop screens, visible focus states and reduced-motion support.",
        ],
      },
    ],
    takeaway:
      "Hardware launches need storytelling and a frictionless buy button. If you're launching a product, I can turn your brief into a store that sells it. Visit tbdrc.com.",
  },
  {
    slug: "freight-forwarder-website-shipment-tracking",
    title: "A freight website customers use: tracking, quotes and live chat",
    metaTitle: "A Freight Forwarder Website with Shipment Tracking",
    description:
      "How Freightwave Global's WordPress site lets customers track shipments, request quotes and chat on any phone, across air, sea, ground and rail freight.",
    published: "2026-12-05",
    project: "freightwave-global",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "Logistics", "Shipment tracking", "Elementor", "Lead generation"],
    intro:
      "Freightwave Global moves documents, parcels and commercial freight by air, sea, road and rail. Its customers come to the website for three things: track a shipment, get a quote and know they can reach a real person.",
    sections: [
      {
        heading: "Tracking on the home screen",
        body: [
          "Shipment tracking is one click from every page, powered by WPCargo, so customers don't need to email to find out where their cargo is. A quick-quote form sits next to it for new business.",
        ],
      },
      {
        heading: "Services explained simply",
        body: [
          "Separate pages for air, sea and ground shipping explain each option in plain language, with a testimonial slider, FAQ and blog to build trust with first-time customers.",
        ],
      },
      {
        heading: "Fixes that keep it working",
        body: [
          {
            list: [
              "A custom plugin that keeps live chat working properly on phones",
              "A migration-cleanup plugin that removed leftovers from the old site",
              "Elementor Pro templates the team can edit without code",
            ],
          },
        ],
      },
    ],
    takeaway:
      "A logistics website earns its keep by answering 'where is my shipment?' and 'what will it cost?' instantly. If your customers keep calling for updates, a tracking-first site saves time on both sides. Visit freightwaveglobal.com.",
  },
];
