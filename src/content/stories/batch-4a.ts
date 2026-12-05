import type { Article } from "../articles";

/** Build stories, batch 4 (part A). Facts come from each project's handoff notes, source code and live pages. */
export const batch4a: Article[] = [
  {
    slug: "heavy-equipment-parts-website-catalog-flipbook",
    title: "A heavy-equipment parts site with a searchable catalogue and a page-turning flipbook",
    metaTitle: "A Heavy-Equipment Parts Website Concept",
    description:
      "How the Forge74 concept presents a parts supplier in four scroll-snapped sections, with a searchable catalogue, a PDF flipbook and three languages.",
    published: "2026-12-05",
    project: "forge74",
    services: ["website-development"],
    tags: ["JavaScript", "Vite", "Industrial", "Multilingual", "Concept"],
    intro:
      "Fleet operators buying heavy-equipment parts want one thing: the right part, quickly. Forge74 is a concept site for a parts supplier that needed to look as solid as the machines it serves while getting buyers to a part number fast.",
    sections: [
      {
        heading: "Four sections, one scroll",
        body: [
          "The site is four full-screen sections: introduction, systems, catalogue and contact, joined by native scroll snapping. Each system, from engines and hydraulics to undercarriage, leads to the same searchable parts desk.",
        ],
      },
      {
        heading: "A catalogue you can leaf through",
        body: [
          {
            list: [
              "A searchable, filterable part catalogue",
              "A lightweight PDF flipbook: drag a page corner to turn it, like a printed catalogue",
              "English, Spanish and German interface text",
              "No runtime framework, so it loads fast",
            ],
          },
        ],
      },
      {
        heading: "Placeholders, clearly marked",
        body: [
          "The requirements document didn't include the final brand identity, addresses or part numbers, so the brand, contact details, figures and catalogue entries are polished placeholders. They show the client exactly where the real data will go.",
        ],
      },
    ],
    takeaway:
      "Industrial buyers judge a supplier by how fast they find a part. If your catalogue lives in PDFs, I can turn it into a site buyers can search. See the concept at forge74-industrial-experience.vercel.app.",
  },
  {
    slug: "luxury-chinese-brand-homepage-collector-stones",
    title: "A homepage that feels like a gallery: a Chinese-language site for a rare-stone brand",
    metaTitle: "A Luxury Chinese-Language Homepage for a Stone Brand",
    description:
      "How the Wolf Rocks homepage presents one-of-a-kind Yinshan stones like a museum exhibit, fully in Chinese, with origin stories and private viewings.",
    published: "2026-12-05",
    project: "wolf-rocks",
    services: ["website-development"],
    tags: ["Next.js", "React", "Chinese", "Luxury", "Art direction"],
    intro:
      "Wolf Rocks (狼山石) sells collector stones from the Langshan section of the Yinshan mountains in Inner Mongolia. Every piece is unique, so a catalogue grid would undersell them. The homepage had to feel like walking through a gallery.",
    sections: [
      {
        heading: "Pace, not products",
        body: [
          "The page moves slowly and deliberately. It opens on a single statement about nature's masterpiece, then shows four curated pieces, one for each type: hand pieces, plaques, bead bracelets and sculptural ornaments.",
        ],
      },
      {
        heading: "Telling the stone's story",
        body: [
          {
            list: [
              "The brand's origin story: how the stone formed and why each texture never repeats",
              "Short motion chapters that follow a stone from raw rock to finished piece",
              "A section on the artisans, who follow the stone's natural grain",
              "An invitation to book a private viewing rather than add to cart",
            ],
          },
        ],
      },
      {
        heading: "Built for Chinese readers",
        body: [
          "All the content is in Simplified Chinese, with English used only as a design accent. It's built in Next.js, React and TypeScript with Tailwind CSS, on a Vite-based build.",
        ],
      },
    ],
    takeaway:
      "When every product is one of a kind, the website has to sell the story. If you sell rare or high-value pieces, I can design a site with the right pace and tone. See it at jade-homepage-teal.vercel.app.",
  },
  {
    slug: "cosmetic-packaging-woocommerce-catalogue-import",
    title: "From supplier spreadsheets to a cosmetic-packaging catalogue, without guessing",
    metaTitle: "A Cosmetic Packaging Catalogue in WooCommerce",
    description:
      "How TG Packaging's WordPress site got an editable homepage plugin and a 51-product WooCommerce catalogue imported from the client's own documents.",
    published: "2026-12-05",
    project: "tg-packaging",
    services: ["wordpress-development", "ecommerce-development"],
    tags: ["WordPress", "WooCommerce", "Custom plugin", "Product import", "Packaging"],
    intro:
      "TG Packaging makes perfume bottles and cosmetic packaging for beauty brands. The site already had a theme and a catalogue structure. It needed a homepage that matched the client's mockup, 'The sculpture of scent', and a full product range loaded from their documents.",
    sections: [
      {
        heading: "A homepage plugin instead of a new theme",
        body: [
          "Replacing the theme would have meant rebuilding every inner page. Instead, I built TG Homepage Studio, a plugin that adds an editable homepage based on the client's mockup and polishes the existing pages and WooCommerce catalogue. A second plugin holds the client's approved changes to forms, monochrome styling and motion, so the original theme stays untouched and updatable.",
          "Later releases added an About page, a blog with subscriptions and more editable content.",
        ],
      },
      {
        heading: "Importing only what's complete",
        body: [
          "The product data came from the client's workbooks. An import script produced:",
          {
            list: [
              "51 complete products: 48 perfume bottles and 3 essential-oil and lotion items",
              "51 product images, one for each product",
              "A report listing three bottle rows left out because they had no item code, weight, capacity or dimensions",
            ],
          },
          "Leaving incomplete rows out, and saying so, is better than publishing products with missing specifications.",
        ],
      },
    ],
    takeaway:
      "B2B catalogues are only as good as their data. If your products live in spreadsheets, I can get them online accurately and build pages your team can edit.",
  },
  {
    slug: "wordpress-packaging-theme-core-plugin-bilingual",
    title: "A cosmetic-packaging site where the content lives in a plugin, not the theme",
    metaTitle: "A WordPress Theme and Core Plugin for B2B Packaging",
    description:
      "How Topfeel's custom WordPress theme and companion plugin keep products, settings and enquiries editable, with an English and Chinese switcher.",
    published: "2026-12-05",
    project: "topfeel",
    services: ["wordpress-development", "website-development"],
    tags: ["WordPress", "Custom theme", "Custom plugin", "B2B", "Packaging"],
    intro:
      "Topfeel is a cosmetic-packaging supplier that takes beauty brands from concept and mould development to production and delivery. Its site needed to turn brands into quote requests and stay easy for the team to update.",
    sections: [
      {
        heading: "Theme for looks, plugin for content",
        body: [
          "The site is split in two. Topfeel Dynamic is the theme: warm ivory, blush and champagne, with gentle scroll reveals and mobile navigation. Topfeel Core is the companion plugin that holds the business content, so a future redesign doesn't lose any of it:",
          {
            list: [
              "Site settings for the hero, company profile, statistics, business details and social links",
              "Products with specifications, materials, capacities, types and nested categories",
              "Contact and product enquiries stored in WordPress",
              "Customer accounts and three launch blog posts",
            ],
          },
        ],
      },
      {
        heading: "Built to convert",
        body: [
          "A Get a Quote button sits in the header, and an accessible enquiry window keeps the form one click away. An English and Chinese switcher translates the interface and core sections, and animations calm down for visitors who prefer reduced motion.",
        ],
      },
    ],
    takeaway:
      "Keeping content separate from design means your site can be refreshed without starting again. If you need a B2B site that's easy to run, I can build it this way.",
  },
  {
    slug: "industrial-textiles-wordpress-catalogue-client-revisions",
    title: "Building an industrial textiles site through three rounds of client feedback",
    metaTitle: "An Industrial Textiles B2B Site in WordPress",
    description:
      "How NEWCO's WordPress site serves industrial buyers with a search-led catalogue, a fixed product-page structure and a simpler enquiry form.",
    published: "2026-12-05",
    project: "newco",
    services: ["wordpress-development", "website-development"],
    tags: ["WordPress", "Elementor Pro", "B2B", "Manufacturing", "Client feedback"],
    intro:
      "NEWCO, headquartered in Calgary, makes engineered textiles such as mesh belts and filter cloths for industry. Its buyers know exactly what they need, so the site had to help them find the right fabric and send a clear enquiry.",
    sections: [
      {
        heading: "A structure every product follows",
        body: [
          "The site has eight main pages, including three product-family pages. Every product page follows the same order the client approved: introduction, features, technical information, custom solutions, FAQ and a quote request. Engineers learn the layout once and find what they need on every page.",
          "The catalogue on the home page is search-led. Under the heading 'Find the fabric you want', product cards appear only after the visitor presses Search, so the page stays focused.",
        ],
      },
      {
        heading: "Feedback made it lighter",
        body: [
          "Over three rounds of client feedback, the site became simpler and faster:",
          {
            list: [
              "The custom cursor, animated mesh, parallax and 3D tilt effects were removed for a bright, lightweight design",
              "The enquiry form went down to five fields: name, email, company, subject and message",
              "The header kept the three product families as direct links, with a Send Inquiry button",
              "Motion was limited to smooth CSS transforms and turned off for visitors who prefer reduced motion",
            ],
          },
          "Chrome testing confirmed no sideways scrolling and no console errors, and no extra plugins were added.",
        ],
      },
      {
        heading: "Honest placeholders",
        body: [
          "Technical specifications stay marked as review placeholders until NEWCO confirms them, because a wrong specification costs an industrial buyer real money.",
        ],
      },
    ],
    takeaway:
      "Good B2B sites get simpler with feedback, not busier. If you sell technical products, I can build a site that makes enquiring easy.",
  },
  {
    slug: "woocommerce-custom-bracelet-builder-server-validation",
    title: "A bead-by-bead bracelet designer for WooCommerce, with prices the browser can't change",
    metaTitle: "A WooCommerce Custom Bracelet Builder",
    description:
      "How Herzite's bracelet designer lets shoppers build a bracelet bead by bead, while the server checks every bead, size and price before it reaches the cart.",
    published: "2026-12-05",
    project: "herzite",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Product builder", "Security", "Jewelry"],
    intro:
      "Herzite makes personalised crystal bracelets. The brand wanted customers to design their own, choosing every stone, rather than pick from stock. That meant a custom builder inside a WooCommerce store, and a way to make sure the price in the cart was always right.",
    sections: [
      {
        heading: "Design it bead by bead",
        body: [
          "The Bracelet Designer page, under the line 'Make meaning, bead by bead', works like this:",
          {
            list: [
              "A library of stones to search and filter by colour",
              "Bead sizes of 6, 8, 10 or 12 mm, with the price adjusting for size",
              "A live bracelet preview: drag a bead away to remove it",
              "A choice of wrist size and an optional silver or gold finish",
              "A running total that updates as the design changes",
            ],
          },
        ],
      },
      {
        heading: "Never trust the price from the browser",
        body: [
          "Anything calculated in the browser can be changed by a determined visitor. So when a design is added to the cart, the server checks it again: every bead must be in the catalogue, sizes must be valid, there must be between 1 and 32 beads, and their total width must fit the chosen wrist size. The server then calculates the price itself and applies it to the cart.",
        ],
      },
      {
        heading: "A theme built around it",
        body: [
          "The builder sits in HERZITE Atelier, a custom WooCommerce theme with pages for materials, the brand story and a gallery of customer creations.",
        ],
      },
    ],
    takeaway:
      "A product configurator sells, as long as it's accurate. If you want customers to personalise your products, I can build the designer and the checks behind it.",
  },
];
