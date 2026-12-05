import type { Article } from "../articles";

/** Build stories, batch 4 (part B). Facts come from each project's handoff notes, source code and live pages. */
export const batch4b: Article[] = [
  {
    slug: "shopify-bundle-builder-and-rewards-theme",
    title: "Tiered bundles and points-to-cash rewards in a custom Shopify theme",
    metaTitle: "A Shopify Bundle Builder and Rewards Page",
    description:
      "How Petfu's custom Shopify 2.0 theme adds a tiered bundle builder and a points-to-cash rewards page, and what has to run on the server to keep both secure.",
    published: "2026-12-05",
    project: "petfu",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "Bundles", "Loyalty", "Pet food"],
    intro:
      "Petfu is a pet brand that wanted a premium store its team could edit entirely in Shopify. It also wanted two features that drive repeat orders: bundles that get cheaper as you add items, and a rewards programme where points turn into money off.",
    sections: [
      {
        heading: "A bundle builder with clear tiers",
        body: [
          "On the Bundles page, shoppers pick up to seven items and watch their savings grow in real time:",
          {
            list: [
              "1–2 items at the standard price",
              "3–4 items at 10% off",
              "5–7 items at 15% off",
              "An optional subscription toggle shown in the preview",
            ],
          },
          "The whole bundle goes into the cart in one step, and every line is tagged with a bundle ID. The setup guide specifies a Shopify discount function that reads those tags and applies the right tier at checkout, so the discount can't be changed in the browser.",
        ],
      },
      {
        heading: "Rewards that turn into cash",
        body: [
          "The Rewards page follows a join, earn, redeem journey, with five tiers from $5 for 100 points to $50 for 1,000. Redemption has to be secure, so the theme hands it to a server endpoint, specified in the setup guide, that verifies the customer, deducts the points and creates a one-time discount code. In the theme editor, a safe preview generates a demo code instead.",
        ],
      },
      {
        heading: "Editable, and fully licensed",
        body: [
          "Everything sits in Online Store 2.0 sections the team can edit, and the header's mega-menu opens on hover or keyboard focus. The illustrated animals are open-licensed emoji artwork, with the licence files kept in the theme. An interactive Next.js demo presents the design alongside the theme.",
        ],
      },
    ],
    takeaway:
      "Bundles and loyalty programmes grow order value, but only if they can't be gamed. I can build them into your Shopify theme with the right checks behind them. See the design demo at petfu-shopify.vercel.app.",
  },
  {
    slug: "housing-society-software-marketing-site-nextjs",
    title: "Explaining housing-society software to committees, in plain language",
    metaTitle: "A Marketing Site for Housing Society Software",
    description:
      "How Asset Care's Next.js site explains maintenance, billing, notices and registers with a demo workspace, and the plan to finish the PHP app behind it.",
    published: "2026-12-05",
    project: "asset-care",
    services: ["website-development", "web-app-development"],
    tags: ["Next.js", "React", "TypeScript", "SaaS", "Property management"],
    intro:
      "Asset Care is software for cooperative housing societies. Its buyers are committee members, not software people. The marketing site had to show what the product does in everyday terms: maintenance, notices, billing and records.",
    sections: [
      {
        heading: "Show the product, don't describe it",
        body: [
          "The home page hero is a demo workspace: a society overview with maintenance requests, notices and meetings, billing and receipts, and a simple report, assign and resolve workflow. Committees see their own daily work on screen before reading a word of sales copy.",
          "A second page maps every module and shows the mobile experience. The product language comes from the client's real application, so the site promises only what the software does.",
        ],
      },
      {
        heading: "Checked before launch",
        body: [
          "It's built in Next.js, React, TypeScript and Tailwind CSS, with sharing images and page metadata. Automated checks confirm both pages render correctly on the server, and layouts were set for desktop, tablet and mobile.",
        ],
      },
      {
        heading: "A plan for the app itself",
        body: [
          "The client's PHP and MySQL application had three unfinished menus. I wrote a completion plan: a database copy with no real resident data, a staging environment, a security review covering passwords, sessions, roles, file uploads and payment callbacks, and a rollback plan before anything goes live.",
        ],
      },
    ],
    takeaway:
      "Software sells when buyers can picture using it. If you have a product to explain, or an app to finish safely, I can help with both. See it at houshing-asset-care.vercel.app.",
  },
  {
    slug: "smsf-audit-firm-website-concept-quote-funnel",
    title: "Earning accountants' trust: a concept site for an SMSF audit practice",
    metaTitle: "An SMSF Audit Firm Website Concept",
    description:
      "How the Verita concept wins trust from accountants with three buyer pathways, a visible four-stage process and a quote funnel, with no inflated claims.",
    published: "2026-12-05",
    project: "verita-smsf-audit",
    services: ["website-development", "wordpress-development"],
    tags: ["Next.js", "React", "WordPress", "Professional services", "Lead generation"],
    intro:
      "Self-managed super funds in Australia need an independent audit every year. The people choosing an auditor are usually accountants, who are careful and short on time. Verita is a concept site for an audit practice that wants those accountants to trust it quickly.",
    sections: [
      {
        heading: "Three pathways for three audiences",
        body: [
          {
            list: [
              "Accounting firms: an audit relationship they can schedule and rely on",
              "SMSF administrators: repeatable, high-volume work with visible progress",
              "Trustees: what's needed and why, without the jargon",
            ],
          },
        ],
      },
      {
        heading: "A process you can see",
        body: [
          "The audit is explained in four stages, from confirming scope and independence to the signed outcome. A dedicated section explains why independence matters and links to the regulator's guidance. The copy avoids inflated claims; trust comes from showing how the work is done.",
        ],
      },
      {
        heading: "Two builds, one design",
        body: [
          "The concept has nine responsive pages in Next.js with subtle Motion animation, leading to a request-a-quote flow. A matching custom WordPress block theme and quote-form plugin were built too, so the practice can run the same design in WordPress.",
        ],
      },
    ],
    takeaway:
      "Professional services sell on trust and clarity. If you run a practice that needs better enquiries from other professionals, I can build the site that earns them. See the concept at verita-smsf-audit.vercel.app.",
  },
  {
    slug: "safe-wordpress-backup-restore-static-client-preview",
    title: "Restoring a WordPress backup safely and sharing it as a static preview",
    metaTitle: "Restoring a WordPress Backup Safely in Docker",
    description:
      "How Van Shi Furniture's WordPress backup was restored in a private Docker setup, then shared as a static preview with no database or admin files.",
    published: "2026-12-05",
    project: "van-shi-furniture",
    services: ["wordpress-development"],
    tags: ["WordPress", "Docker", "Security", "Static export", "Furniture"],
    intro:
      "Van Shi Furniture sent a WordPress backup of its luxury showroom site and wanted to review it. The backup came with a modified copy of a migration plugin, the kind of file that can hide malicious code. The job was to restore the site and show it to the client without trusting that plugin or exposing anything sensitive.",
    sections: [
      {
        heading: "Restore it locally, without the risky plugin",
        body: [
          "I restored the backup in Docker on my own machine, without using the supplied modified plugin. The site was reachable only from that computer, so nothing was exposed to the internet while it was being checked.",
        ],
      },
      {
        heading: "Share a static preview, not the WordPress site",
        body: [
          "To show the client, I exported the site as static pages and hosted those on Vercel:",
          {
            list: [
              "No database, passwords, PHP or admin files in the preview",
              "Images optimised during the export",
              "A check that verifies every export before it goes up",
              "Hidden from search engines, and the contact form is display-only",
            ],
          },
          "WordPress editing stays in the local environment, where it's safe.",
        ],
      },
      {
        heading: "The design",
        body: [
          "The site itself is a dark, editorial showroom, so the review could focus on design and content, not on server risk.",
        ],
      },
    ],
    takeaway:
      "A backup from an unknown source needs care before it goes anywhere near a server. If you need a site restored, moved or reviewed safely, I can do it. See the preview at van-shi-furniture-client-preview.vercel.app.",
  },
  {
    slug: "shopify-product-title-typography-reference-store",
    title: "Matching a reference store's product titles across a Shopify theme",
    metaTitle: "Refining Shopify Product Titles to a Reference Store",
    description:
      "How Star Jewelry's Shopify product titles were resized to match a reference store on the home page, collections and product pages, leaving prices alone.",
    published: "2026-12-05",
    project: "star-jewelry",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "CSS", "Typography", "Jewelry"],
    intro:
      "Star Jewelry sells necklaces, bracelets, rings, earrings and hair jewellery worldwide. The owner pointed to a competitor's store and asked for one specific change: product titles the same size as theirs, everywhere on the site.",
    sections: [
      {
        heading: "One change, applied everywhere",
        body: [
          "Product titles appear in several places in a Shopify theme, and each can be styled separately. The change had to cover all of them:",
          {
            list: [
              "Product cards on the home page",
              "Product grids in every collection",
              "The title on each product page",
            ],
          },
          "The brief was clear that only the title size should change, so prices kept their existing size.",
        ],
      },
      {
        heading: "Working on the right copy",
        body: [
          "The client named the exact theme copy to edit, and the changes were made there. Nothing else in the store, from worldwide shipping to multiple currencies, needed to change.",
        ],
      },
    ],
    takeaway:
      "Small, precise changes are what keep a store looking polished. If your Shopify store needs refining to match the stores you compete with, I can make exact changes without breaking what works. Visit starjewelry.store.",
  },
  {
    slug: "shopify-skincare-store-morocco-mad-pricing",
    title: "A curated skincare store for Morocco, priced in dirhams",
    metaTitle: "A Shopify Skincare Store with Pricing in MAD",
    description:
      "How Leki's custom Shopify theme sells a curated Eucerin range in Moroccan dirhams, with sale pricing, a cart drawer and a scripted catalogue.",
    published: "2026-12-05",
    project: "nour-skin",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "Localisation", "Beauty", "Product import"],
    intro:
      "Leki sells Eucerin skincare in Morocco. Shoppers there want to see prices in dirhams and trust that a store is genuine before they buy. The store needed to be clean, local and quick to stock.",
    sections: [
      {
        heading: "Local from the first glance",
        body: [
          "The announcement bar says it plainly: curated Eucerin skincare, prices in MAD. Every price shows in dirhams, and sale items show the regular price beside the sale price, so the saving is clear.",
        ],
      },
      {
        heading: "A lean custom theme",
        body: [
          "The theme is custom and small: a header and footer, a product grid, product, collection, cart and search templates, and a cart drawer so shoppers can keep browsing after adding an item. 'The skin edit' on the home page leads to all 20 products.",
        ],
      },
      {
        heading: "A catalogue built by script",
        body: [
          "Rather than entering products by hand, a script turns a list of product sources into a Shopify import file with titles, descriptions, features, specifications, prices, sale prices and images. Adding products later means updating the list and running it again.",
        ],
      },
    ],
    takeaway:
      "Selling in a new market starts with local prices and trust. If you're launching a store for a specific country, I can build it lean and localised. Visit leki-maroc.com.",
  },
];
