import type { Article } from "../articles";

/** Build stories, batch 3 (part A). Facts come from each project's handoff notes, READMEs and live pages. */
export const batch3a: Article[] = [
  {
    slug: "opencart-luxury-handbag-watch-boutique",
    title: "Turning a busy perfume template into a calm luxury boutique on OpenCart",
    metaTitle: "A Luxury Handbag & Watch Store on OpenCart 4",
    description:
      "How AUREVE's OpenCart 4 and Journal 3 store went from a dense perfume template to an editorial handbag and watch boutique in English and Chinese.",
    published: "2026-12-05",
    project: "aureve",
    services: ["ecommerce-development"],
    tags: ["OpenCart", "Journal 3", "Luxury retail", "Bilingual", "E-commerce"],
    intro:
      "AUREVE sells handbags and watches from several brands. Its store started life as a perfume template: crowded, loud and built for a different product. Luxury shoppers expect the opposite, so the front end had to be rebuilt around space, imagery and restraint.",
    sections: [
      {
        heading: "From catalogue to edit",
        body: [
          "Instead of a wall of products, the home page now reads like an edit. It opens with 'Objects of Distinction', then leads visitors into two clear collections, handbags and watches, with campaign imagery and short, considered copy in place of discount banners.",
        ],
      },
      {
        heading: "Rebuilt on the platform the client already runs",
        body: [
          "The store stays on OpenCart 4 with the Journal 3 theme, so the client keeps the admin they know. The work was in the front end:",
          {
            list: [
              "An editorial layout with generous spacing and a restrained palette",
              "Campaign-style imagery for each collection",
              "An English and Chinese storefront",
              "OpenCart's own features kept intact: accounts, wishlist, compare and multi-currency prices",
            ],
          },
        ],
      },
      {
        heading: "Why not start again?",
        body: [
          "A new platform would have meant migrating products, customers and orders for no gain to the shopper. Reworking the presentation layer gave the premium feel the brand needed at a fraction of the cost and risk.",
        ],
      },
    ],
    takeaway:
      "A luxury store sells with restraint. If your shop looks cheaper than your products, I can rework its design without moving platforms. Visit affluxcollect.com.",
  },
  {
    slug: "medical-device-b2b-website-nextjs-preview",
    title: "Designing a B2B medical-device website around how buyers actually enquire",
    metaTitle: "A B2B Medical Device Website Preview in Next.js",
    description:
      "How the ADS preview maps a medical-device maker's catalogue, buyer paths and OEM service into a Next.js site with a quote list that follows buyers.",
    published: "2026-12-05",
    project: "ads-advanced-device-systems",
    services: ["website-development"],
    tags: ["Next.js", "TypeScript", "B2B", "Medical devices", "Lead generation"],
    intro:
      "ADS Advanced Device Systems makes medical devices for hospitals, distributors and brands that want their own label. Each of those buyers arrives with a different question, so this conversion preview was built to show how a site can answer all of them before a sales call.",
    sections: [
      {
        heading: "A route for every buyer",
        body: [
          "The preview is a full multi-page site, not a single landing page:",
          {
            list: [
              "A product catalogue with detailed product pages",
              "A solutions section with four paths for different types of buyer",
              "An OEM/ODM page for brands that want private-label products",
              "Case studies, news, support and contact pages",
            ],
          },
        ],
      },
      {
        heading: "A quote list that follows the buyer",
        body: [
          "B2B buyers rarely want one product. Any product can be added to a quote list that is saved in the browser and stays with the buyer from page to page, so they can build a request across the whole catalogue and send it in one go.",
        ],
      },
      {
        heading: "Honest about what is a preview",
        body: [
          "It's built in Next.js and TypeScript. Forms simulate submission and the product content is placeholder, clearly marked for the client to check against real specifications before launch. That lets the team agree on structure and flow first, without anyone mistaking draft specs for real ones.",
        ],
      },
    ],
    takeaway:
      "In B2B, the site's job is to turn interest into a qualified enquiry. If your buyers need specs, options and a quote, I can design the path that gets them there. See the preview at ads-advanced-device-systems.vercel.app.",
  },
  {
    slug: "electrical-brand-website-concept-product-finder",
    title: "A premium electrical brand concept with product filtering and instant search",
    metaTitle: "A Premium Electrical Brand Website Concept",
    description:
      "How the Hymel Electric concept pairs product filtering, an application console and instant search with a fast, accessible static build.",
    published: "2026-12-05",
    project: "hymel-electric",
    services: ["website-development"],
    tags: ["HTML", "CSS", "JavaScript", "Accessibility", "Manufacturing"],
    intro:
      "Hymel Electric wanted to look like a premium brand rather than another parts supplier. This concept shows how an electrical manufacturer's site can feel considered while still helping engineers and buyers find the right product quickly.",
    sections: [
      {
        heading: "Find the product, fast",
        body: [
          {
            list: [
              "Product filtering, so buyers narrow the range in a few clicks",
              "An interactive application console for exploring the range",
              "A search panel that opens from anywhere on the site",
              "Enquiries that hand off straight to email",
            ],
          },
        ],
      },
      {
        heading: "Premium without the weight",
        body: [
          "It's plain HTML, CSS and JavaScript, with no framework to download. Vercel serves it with security headers and caching rules, so repeat visits load almost instantly.",
        ],
      },
      {
        heading: "Accessible by default",
        body: [
          "Navigation works with a keyboard, and animations calm down for anyone whose device asks for reduced motion. A premium feel should never cost a visitor the ability to use the site.",
        ],
      },
    ],
    takeaway:
      "A concept lets a brand see and test its new site before committing. If you want to look as good as your products, I can design and build it. See the concept at hymel-electric.vercel.app.",
  },
  {
    slug: "machinery-exporter-catalogue-website-printable-specs",
    title: "A machinery catalogue buyers can search, filter and print",
    metaTitle: "A Searchable, Printable Machinery Catalogue Site",
    description:
      "How the Furui Machinery site gives overseas buyers a mega-menu, catalogue search, filters, product pages and printable spec sheets, with no framework.",
    published: "2026-12-05",
    project: "furui-machinery",
    services: ["website-development"],
    tags: ["HTML", "CSS", "JavaScript", "B2B", "Manufacturing"],
    intro:
      "Machinery buyers compare specifications, share them with colleagues and often print them for a meeting. Furui Machinery's site was built around that habit: find the machine, check the numbers, take a sheet away.",
    sections: [
      {
        heading: "Built for browsing a big range",
        body: [
          {
            list: [
              "A mega-menu that shows the whole range at a glance",
              "Catalogue search and filters",
              "Four detailed product pages as the template for the rest",
              "A printable catalogue and printable product sheets",
            ],
          },
        ],
      },
      {
        heading: "Fast and usable everywhere",
        body: [
          "It's a static multi-page site in HTML, CSS and JavaScript, so it loads quickly even on slow connections abroad. It works with a keyboard and respects reduced-motion settings.",
        ],
      },
      {
        heading: "A demo that doesn't pretend",
        body: [
          "The quote form is a demo and sends no data until it's connected to the client's inbox, and the specifications are marked for the client to confirm. Buyers act on numbers, so none go live unchecked.",
        ],
      },
    ],
    takeaway:
      "Exporters win when buyers can compare and share specs easily. If your catalogue lives in PDFs and emails, I can turn it into a site that does the selling. See it at furui-machinery.vercel.app.",
  },
  {
    slug: "wordpress-block-theme-construction-export-company",
    title: "One brand, two businesses: a WordPress block theme for a construction and export firm",
    metaTitle: "A Custom WordPress Block Theme for a Corporate Site",
    description:
      "How Pushkey's custom WordPress block theme presents construction and trading as equal strengths, with a brand guide and no unverified claims.",
    published: "2026-12-05",
    project: "pushkey",
    services: ["wordpress-development", "website-development"],
    tags: ["WordPress", "Block theme", "Next.js", "Corporate", "Branding"],
    intro:
      "Pushkey works in construction and in trading and export. Most corporate sites would put one first and bury the other. The brief was a site that presents both as equal strengths, under one clear brand.",
    sections: [
      {
        heading: "A brand guide before the build",
        body: [
          "The site follows a short brand guide built on a simple story, vision to legacy, with a gold key as the symbol between them. Colours, type and imagery all come from that guide, so every page feels like the same company.",
        ],
      },
      {
        heading: "A block theme the team can edit",
        body: [
          "It's a custom WordPress block theme, so the team edits pages in the standard block editor with the design built into the theme so pages stay consistent. A Next.js version of the same design was built alongside it to preview the site.",
        ],
      },
      {
        heading: "Only claims that can be backed up",
        body: [
          "Corporate sites often fill space with founding years, awards and certifications. This one states none that the client hasn't confirmed. Credibility comes from clear service pages and a direct route to contact, not from claims that could be questioned later.",
        ],
      },
    ],
    takeaway:
      "A company with more than one line of business needs a site that explains both without confusion. I can build a WordPress theme your team can run. See the preview at pushkey-corporate-website.vercel.app.",
  },
  {
    slug: "shopify-jewelry-theme-product-import-from-word-docs",
    title: "From Word documents to a Shopify store: building a jewelry theme and its catalogue",
    metaTitle: "A Custom Shopify Jewelry Theme and Product Import",
    description:
      "How Ripples Jewelry's custom Shopify 2.0 theme was built, and how 21 products and 73 images were turned from Word documents into an import-ready CSV.",
    published: "2026-12-05",
    project: "ripples-jewelry",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "Theme development", "Product import", "Jewelry"],
    intro:
      "Ripples Jewelry makes crystal bracelets, necklaces and keepsakes meant to be given. The brand wanted a store that feels personal, and its product details arrived the way small businesses often keep them: in Word documents.",
    sections: [
      {
        heading: "A theme the owner controls",
        body: [
          "The store runs on a custom Online Store 2.0 theme, ripples-atelier. Almost everything a shop owner wants to change is a setting in the theme editor:",
          {
            list: [
              "Hero slides the owner changes without code",
              "A soft, muted colour palette that suits the jewelry",
              "A newsletter pop-up with a sign-up offer",
            ],
          },
        ],
      },
      {
        heading: "Word documents in, CSV out",
        body: [
          "Rather than typing products in by hand, I wrote a generator that reads the client's documents and produces a Shopify import file. The first 21 products came through, with 73 images matched to the right product by SKU.",
          "The documents didn't include prices, so the generator left those blank and flagged them for the client instead of guessing. A wrong price on a live store is worse than a missing one.",
        ],
      },
    ],
    takeaway:
      "The slowest part of launching a store is often getting products in. I can build your theme and turn whatever your product data looks like into a clean import. Visit ripplesjewelry.com.",
  },
  {
    slug: "wordpress-agency-site-rebrand-and-cpanel-cleanup",
    title: "Rebranding a WordPress agency site and freeing 6 GB of server space safely",
    metaTitle: "A WordPress Rebrand and a Safe cPanel Clean-Up",
    description:
      "How VZYBLE's WordPress site got its new logo, schema and social previews, and how a careful cPanel clean-up freed about 6.27 GiB without losing a backup.",
    published: "2026-12-05",
    project: "vzyble",
    services: ["wordpress-development"],
    tags: ["WordPress", "cPanel", "Branding", "Schema", "Maintenance"],
    intro:
      "VZYBLE is an AI SEO agency in Kolkata. Its WordPress site, built with Live Composer, carries a cost-estimate form, case studies and WhatsApp contact. A rebrand was due, and the hosting account had quietly filled up.",
    sections: [
      {
        heading: "The rebrand, done carefully",
        body: [
          {
            list: [
              "The new logo and site icon across the site",
              "Header and footer templates updated, with a backup taken first",
              "Organisation schema set up in Yoast",
              "Social previews fixed, so shared links show the right title and image",
            ],
          },
        ],
      },
      {
        heading: "An audit before any deletion",
        body: [
          "The cPanel account was close to full. I audited what was using the space before removing anything, and freed about 6.27 GiB:",
          {
            list: [
              "15 surplus backups removed, 12 kept",
              "Leftover Node caches cleared",
              "An old ZIP archive deleted only after its 31,366 files passed an integrity test",
            ],
          },
        ],
      },
      {
        heading: "Why the caution matters",
        body: [
          "On a live business site, you can't undo a deleted backup. Testing archives and keeping a safe set of backups means the space came back with no risk to the site.",
        ],
      },
    ],
    takeaway:
      "Maintenance is invisible until it goes wrong. If your WordPress site needs a refresh or your hosting is full, I'll do it carefully, backups first. Visit vzyble.com.",
  },
];
