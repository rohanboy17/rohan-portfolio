import type { Article } from "../articles";

/** Build stories, batch 3 (part B). Facts come from each project's handoff notes, READMEs and live pages. */
export const batch3b: Article[] = [
  {
    slug: "b2b-tea-supplier-website-private-label-quotes",
    title: "Winning overseas tea buyers: a B2B site built around private label and quality",
    metaTitle: "A B2B Website for a Chinese Tea Supplier",
    description:
      "How Xinke Tea's WordPress site answers importers' questions on range, private label and quality control, with a quote request one click away on every page.",
    published: "2026-12-05",
    project: "xinke-tea",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "WooCommerce", "B2B", "Export", "Food & beverage"],
    intro:
      "Xinke Tea is a Shenzhen supplier selling Chinese tea to brands and importers abroad. Those buyers can't visit the factory, so the website has to answer the questions they would ask in person: what can you supply, can you put my brand on it, and how do you control quality?",
    sections: [
      {
        heading: "Three questions, three sections",
        body: [
          {
            list: [
              "The range: green, black, oolong, white, pu-erh, matcha and hojicha, each with detailed specifications",
              "Private label: custom packaging, blends and OEM service for buyers building their own tea brand",
              "Quality control: how every batch is checked before it ships",
            ],
          },
        ],
      },
      {
        heading: "A quote is never far away",
        body: [
          "B2B buyers don't check out; they ask for a price. A Get a Quote button sits in the header and calls to action appear throughout, alongside the supplier's email, phone and office hours in China time, so overseas buyers know when to expect a reply.",
        ],
      },
      {
        heading: "Built on WordPress and WooCommerce",
        body: [
          "The catalogue uses WooCommerce for its product structure, so the team adds and updates teas the same way they would in any online store.",
        ],
      },
    ],
    takeaway:
      "Exporters are judged by their website before the first sample ships. If you sell to buyers abroad, I can build a site that earns their trust and their enquiries. Visit xinketea.com.",
  },
  {
    slug: "dark-premium-shopify-store-tech-accessories",
    title: "Making gadgets feel premium: a dark Shopify store for a tech accessories brand",
    metaTitle: "A Premium Dark Shopify Store for Tech Accessories",
    description:
      "How LlanoLife's custom Shopify store uses a dark, premium look and clear collections to make gaming and camera accessories feel desirable.",
    published: "2026-12-05",
    project: "llanolife",
    services: ["ecommerce-development"],
    tags: ["Shopify", "Liquid", "Consumer electronics", "Store design"],
    intro:
      "Llano makes laptop cooling pads, gaming mouse pads, camera battery cases and card readers. These are practical products, and stores selling them usually look like spec sheets. The brand wanted its store to make them feel desirable.",
    sections: [
      {
        heading: "Dark, quiet and product-first",
        body: [
          "The store uses a dark, premium palette under the line 'Smart tech, easy life'. Dark backgrounds make RGB lighting and product photography stand out, the way the products look on a gamer's desk.",
        ],
      },
      {
        heading: "Collections shoppers recognise",
        body: [
          {
            list: [
              "Gaming: laptop coolers and gaming accessories",
              "Camera: batteries and power, card readers and accessories",
              "Hot and new labels on menu items, so launches are easy to spot",
            ],
          },
        ],
      },
      {
        heading: "Easy for the brand to run",
        body: [
          "It's a custom Shopify theme, so the team edits sections, promotions and collections in the Shopify editor. Running a discount or adding a new model doesn't need a developer.",
        ],
      },
    ],
    takeaway:
      "Good design can make a practical product feel worth paying more for. If your store undersells your products, I can design one that does them justice. Visit llanolife.com.",
  },
  {
    slug: "wordpress-job-board-plugin-qa-theme",
    title: "Building a job board from a Q&A theme: vacancies as questions, applications as answers",
    metaTitle: "A Custom WordPress Job Board Plugin, Built on Q&A",
    description:
      "How Freelancewfh turned a Q&A theme into a job board with a custom plugin: vacancies as posts, and applications with resumes, documents or video.",
    published: "2026-12-05",
    project: "cockroach-jobs",
    services: ["wordpress-development", "web-app-development"],
    tags: ["WordPress", "Custom plugin", "Job board", "PHP", "Hiring"],
    intro:
      "Freelancewfh, first launched as Cockroach Jobs, is a hiring site for fixed and freelance work in India, aimed at Gen Z. The founders wanted something simpler than a classic job portal: a feed where businesses post a vacancy and applicants simply reply.",
    sections: [
      {
        heading: "Reusing a Q&A engine",
        body: [
          "A question-and-answer site already does most of this: someone posts, others respond, the poster picks the best reply. So the site runs on the InfoCenter Q&A theme with a child theme, and a custom Cockroach Jobs Core plugin turns it into a job board:",
          {
            list: [
              "Each vacancy is a question post with job fields for the employer",
              "Each application is an answer",
              "The best-answer feature becomes a shortlist marker",
              "Starter categories such as IT and software, design, and sales",
            ],
          },
        ],
      },
      {
        heading: "Apply your way",
        body: [
          "Young applicants often have a portfolio rather than a polished CV. Replies accept text, PDF and Word resumes, images, text files and MP4, MOV or WebM video, and more than one resume can be attached.",
        ],
      },
      {
        heading: "Why build on what exists",
        body: [
          "Reusing a mature theme for the community features meant the custom code could focus on what makes it a job board. That kept the build smaller and the site easier to maintain.",
        ],
      },
    ],
    takeaway:
      "The best custom build often reshapes software that already works. If you have an idea for a platform, I can find the fastest reliable way to launch it. Visit freelancewfh.com.",
  },
  {
    slug: "woocommerce-lighting-catalogue-rebuild-webp-avif",
    title: "Rebuilding an LED manufacturer's WooCommerce site from a demo theme",
    metaTitle: "Rebuilding a WooCommerce Lighting Catalogue",
    description:
      "How Wowei Lighting's site went from a demo furniture theme to a tested WooCommerce lighting catalogue, with 133 photos turned into WebP and AVIF.",
    published: "2026-12-05",
    project: "wowei-lighting",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Docker", "Image optimisation", "Manufacturing"],
    intro:
      "Wowei Lighting is a Hangzhou maker of LED lighting, from smart bulbs to track and high-bay lights. When I audited its site, the lighting company was running a furniture theme's demo content.",
    sections: [
      {
        heading: "What the audit found",
        body: [
          {
            list: [
              "A demo furniture theme, reached on a bare IP address",
              "Coming Soon mode switched on",
              "A PHP warning that revealed server file paths",
              "Pages marked as Chinese although the content was English, which confuses search engines",
            ],
          },
        ],
      },
      {
        heading: "A rebuild that can be repeated",
        body: [
          "I rebuilt the store in a Docker environment on current WordPress, WooCommerce and PHP 8.3. A product importer creates the 3 categories and 11 products, and can run again without making duplicates, so the same catalogue can be set up on any server.",
        ],
      },
      {
        heading: "Fast images, checked twice",
        body: [
          "The client supplied 133 original photos. From them came 377 WebP and 377 AVIF files in several sizes, 887 files with the originals, so each browser downloads the smallest format it supports. Pages were checked at 360, 768, 1024 and 1440 pixels with no sideways scrolling, and 11 integrity tests plus a scan for leaked secrets ran before handover.",
          "The rebuilt store has been accepted and goes to the live server once hosting access is provided.",
        ],
      },
    ],
    takeaway:
      "A manufacturer's site should look like its products, not a template. If your store is running on demo content or slow images, I can rebuild it properly and test it before it goes live.",
  },
  {
    slug: "appliance-manufacturer-website-oem-odm-elementor",
    title: "A manufacturer site that wins distributors: instant hot-water dispensers",
    metaTitle: "An OEM/ODM Manufacturer Website in WordPress",
    description:
      "How Yunpei's WordPress and Elementor site, in its blue and orange brand colours, guides overseas distributors from products to an OEM/ODM enquiry.",
    published: "2026-12-05",
    project: "yunpei",
    services: ["website-development", "wordpress-development"],
    tags: ["WordPress", "Elementor", "B2B", "OEM/ODM", "Manufacturing"],
    intro:
      "Zhongshan Yunpei Electric makes instant hot-water dispensers, hot and cold dispensers and induction cookers for markets around the world. Its buyers are distributors and brands, so the site's job is to turn a product browse into a partnership enquiry.",
    sections: [
      {
        heading: "Products explained the way buyers compare them",
        body: [
          "Product pages follow the structure of an industry reference site the client chose, so distributors find information where they expect it. Each model is summarised by what it's for, such as compact everyday capacity or balanced family capacity, before the full specifications.",
        ],
      },
      {
        heading: "OEM/ODM gets its own page",
        body: [
          "Many buyers want the product under their own brand. A dedicated OEM/ODM service page explains how that works, and every page leads to a direct inquiry, along with WhatsApp and the company's social channels.",
        ],
      },
      {
        heading: "On-brand and editable",
        body: [
          "The site is built in WordPress and Elementor, in Yunpei's blue and orange, so the team can update products and pages visually. The About section puts the factory's testing and certifications up front, because that's what an overseas buyer checks first.",
        ],
      },
    ],
    takeaway:
      "For a manufacturer, the website is the first sales meeting. If you sell to distributors or offer OEM/ODM, I can build a site that brings them to you. Visit zsyunpei.com.",
  },
  {
    slug: "woocommerce-repair-parts-catalogue-bulk-import",
    title: "A repair-parts catalogue with thousands of SKUs, and an import process that scales",
    metaTitle: "A WooCommerce Parts Catalogue with Bulk Import",
    description:
      "How Ufixpro's WooCommerce showcase helps buyers find the right phone part and enquire, and how SKU-based CSV imports keep thousands of products manageable.",
    published: "2026-12-05",
    project: "ufixpro",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Elementor", "Product import", "Electronics"],
    intro:
      "Ufixpro supplies phone repair parts: screens, batteries, flex cables and more, across thousands of SKUs. Its buyers are repair shops who need the exact part for an exact model, and prices are agreed by enquiry rather than shown online.",
    sections: [
      {
        heading: "A showcase, not a checkout",
        body: [
          "The store runs on WooCommerce but works as a catalogue. Products show no prices; each page leads to a Contact Us Now enquiry instead. Deep category navigation helps buyers narrow thousands of parts down to the one they need.",
        ],
      },
      {
        heading: "A design layer that survives updates",
        body: [
          "All the visual polish lives in a custom child theme, on top of Elementor and the parent theme. Theme updates can be installed without wiping out the design.",
        ],
      },
      {
        heading: "Bulk import without broken images",
        body: [
          "Adding thousands of products one at a time isn't realistic, so I wrote a guide for bulk CSV imports:",
          {
            list: [
              "Image files named by SKU, so each one matches its product",
              "Images registered through the Media Library, not just uploaded in File Manager, so WordPress knows they exist",
            ],
          },
        ],
      },
    ],
    takeaway:
      "Large catalogues succeed or fail on process. If you have thousands of products to get online, I can build the store and the workflow that keeps it current. Visit ufixpro.com.",
  },
];
