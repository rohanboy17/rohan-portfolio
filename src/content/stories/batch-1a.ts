import type { Article } from "../articles";

/**
 * Build stories, batch 1 (part A): projects added in December 2026. Facts come from each
 * project's handoff notes, audit reports and READMEs. No invented metrics or quotes.
 */
export const batch1a: Article[] = [
  {
    slug: "shipping-container-store-woocommerce-delivered-prices",
    title: "Selling shipping containers online: delivered prices, postcode checks and a 460-product catalogue",
    metaTitle: "Building a UK Shipping Container Store on WooCommerce",
    description:
      "How ATC's WooCommerce store answers a container buyer's two big questions, delivered price and size, with postcode checks, filters and a premium redesign.",
    published: "2026-12-05",
    project: "atc-shipping-containers",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "WordPress", "Logistics", "Product catalogue", "E-commerce SEO"],
    intro:
      "Nobody buys a shipping container on impulse. A buyer wants to know what it costs delivered to their site, whether a 10, 20 or 40 ft unit fits, and what condition it's in. ATC, a UK container depot, had the stock but not a store that answered those questions quickly. Here is how the store was built and then redesigned.",
    sections: [
      {
        heading: "Answer the delivered price first",
        body: [
          "Container prices mean little without delivery, so every listing shows a VAT-inclusive price and a postcode check. A buyer types their postcode and sees whether and how the unit can reach them, before they ever fill in a form.",
          "The shop filters by size and condition (new, one-trip, used) and the mega menu takes buyers straight to the type they need: standard, high cube, refrigerated, tunnel or site units.",
        ],
      },
      {
        heading: "A catalogue buyers can trust",
        body: [
          "I imported a 460-product catalogue into WooCommerce, then rewrote titles and descriptions for search: clear sizes, conditions and door layouts in plain words, the way buyers actually search.",
          "Product photos follow one rule: always show the whole unit. Images are never cropped, and a blurred copy of the same photo fills the frame behind them, with a size badge and stock pill on top.",
        ],
      },
      {
        heading: "From assembled blocks to a designed brand",
        body: [
          "The first version worked, but the client felt it looked like a set of blocks rather than a brand. A design review found the reasons: same-weight cards everywhere, thin body text and a dark hero that hid the most useful feature. The fix was a disciplined restyle, not a rebuild:",
          {
            list: [
              "Navy and safety-yellow kept as the identity, with yellow reserved for primary actions",
              "Real listing photos crossfading behind the hero, each linking to its listing",
              "One line-icon set, coloured icon tiles for benefits and steps",
              "Short, cheap motion only (transform and opacity), switched off for reduced motion",
            ],
          },
          "Every change shipped as a versioned release of a custom theme and plugin, from 1.2 up to 3.2, so the client could review each step and roll back if needed.",
        ],
      },
    ],
    takeaway:
      "For big-ticket, practical products, the store that wins is the one that answers cost, fit and delivery on the first screen. If you sell something buyers research carefully, I can build a store around their real questions. ATC is live at atcshippingcontainer.uk.",
  },
  {
    slug: "german-container-shop-php-size-visualiser",
    title: "A container shop that feels alive: building Container Galerie from scratch in PHP",
    metaTitle: "Building a Motion-Rich Container Shop in PHP",
    description:
      "Container Galerie's German storefront runs without WordPress or a database: instant filters, a to-scale size visualiser, delivery map and VAT cart.",
    published: "2026-12-05",
    project: "container-galerie",
    services: ["ecommerce-development", "website-development"],
    tags: ["PHP", "GSAP", "E-commerce", "Germany", "Motion design"],
    intro:
      "Container Galerie, a container seller near Frankfurt, rejected its first redesign. It wanted a bold, modern shop full of images and motion, where buying a container is easy. I rebuilt the storefront from scratch, in German, with plain PHP, CSS and JavaScript.",
    sections: [
      {
        heading: "Why no WordPress",
        body: [
          "The shop needed custom interactions on almost every page, and the catalogue is small enough to live in JSON files. So the storefront runs on plain PHP with no database and no build step. Prices, VAT, delivery cost and company details sit in one config file; products, categories, FAQs and guides in JSON the client can edit.",
        ],
      },
      {
        heading: "Helping buyers choose the right size",
        body: [
          "The hardest decision when buying a container is size. A size visualiser draws 10, 20 and 40 ft containers to scale next to a person and a car, and a size advisor asks what the container is for. A postcode check draws an animated route on a map of Germany and flags islands where delivery is only on request.",
        ],
      },
      {
        heading: "A shop that feels fast",
        body: [
          {
            list: [
              "Filters update instantly without a page reload, with removable chips and facet counts",
              "Live search (press /), a wishlist, a compare list of up to three and quick view",
              "Product pages with zoom, swipe and lightbox, a spec sheet and a measured drawing",
              "A cart drawer with a breakdown into net price, 19% VAT, delivery and gross total",
              "A three-step quote form for buyers who want an offer instead of checkout",
            ],
          },
          "Motion uses GSAP, ScrollTrigger and Lenis, and every effect switches off when a visitor's system asks for less motion.",
        ],
      },
      {
        heading: "Ready for review, ready for launch",
        body: [
          "The store is live for client review with demo products marked as such. Real stock, photos, phone numbers and the payment provider plug in through the config and data files, without touching templates.",
        ],
      },
    ],
    takeaway:
      "Not every store needs WordPress. If your catalogue is focused and your brand needs a distinctive experience, a lean custom storefront can be faster and easier to run. See the preview at container-galerie-storefront.vercel.app.",
  },
  {
    slug: "importing-10000-products-into-woocommerce",
    title: "Moving 10,261 product records into WooCommerce without losing a thing",
    metaTitle: "Importing 10,000+ Products into WooCommerce, Audited",
    description:
      "How Sauna Shop Ltd's 3,584 products and 6,677 variants were imported, repaired and audited in WooCommerce, with a store the team edits without code.",
    published: "2026-12-05",
    project: "sauna-shop",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "Data migration", "Python", "WordPress", "UK retail"],
    intro:
      "Sauna Shop Ltd sells saunas, heaters, cold-therapy tubs and accessories across the UK. Its catalogue was large and full of variants, and the team needed it moved into WooCommerce intact, then a store it could run without a developer.",
    sections: [
      {
        heading: "The import, in numbers",
        body: [
          {
            list: [
              "3,584 main products: 2,581 simple and 1,003 variable",
              "6,677 variants, for 10,261 catalogue records in total",
              "Gallery repair for 1,002 products, with one temporary image failure fixed on retry",
              "Source ordering, featured flags and review settings restored across all records",
            ],
          },
        ],
      },
      {
        heading: "Checking, not hoping",
        body: [
          "A big import is only finished when it's verified. I wrote Python scripts that audited every main product through WordPress: prices, stock, dimensions, product types, categories, slugs, image availability, ordering and review settings, compared against the source. All of them matched, and all 3,584 category assignments were reconciled.",
        ],
      },
      {
        heading: "A store the team can run",
        body: [
          "A custom visual-editor plugin makes the homepage, collections, header, footer and notices editable from WordPress, with a handoff guide that maps every piece of content to the screen where it's changed. I also wrote the About page and store policies, and built the logo assets.",
          "The mobile header was rebuilt with a compact logo and basket row, labelled actions and search, so shoppers on phones can find products fast.",
        ],
      },
    ],
    takeaway:
      "Moving a large catalogue is risky work, and the risk is in what nobody checks. If you're switching platforms or importing thousands of products, I'll move them and prove they arrived intact. Sauna Shop is live at saunashopltd.co.uk.",
  },
  {
    slug: "watch-marketplace-10571-listings-36-sellers",
    title: "Launching a watch marketplace: 36 sellers, 10,571 listings and 77,296 photos",
    metaTitle: "Launching a Multi-Seller Watch Marketplace on WooCommerce",
    description:
      "How Watch Project 21 got 36 sellers and 10,571 listings into a Dokan marketplace with zero import errors, plus launch checks before anything went public.",
    published: "2026-12-05",
    project: "watch-project-21",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "Dokan", "Marketplace", "Bulk import", "Python"],
    intro:
      "Watch Project 21 is a marketplace for fine watches from independent sellers. The site and theme existed, but it wasn't ready to launch: the sellers weren't set up and more than ten thousand listings were waiting in spreadsheets and photo archives.",
    sections: [
      {
        heading: "Audit before touching anything",
        body: [
          "I started with a read-only audit of the WordPress, WooCommerce and Dokan setup: what worked, what was missing and what would block launch. The plan separated quick fixes from work that needed the owner's decisions, such as payments, shipping rates and escrow providers, so nothing was invented on the client's behalf.",
        ],
      },
      {
        heading: "Sellers and listings at scale",
        body: [
          "Each of the 36 seller accounts was created and matched to its catalogue. A bulk importer then loaded every listing as a hidden draft, linked to the right seller:",
          {
            list: [
              "10,571 listings and 77,296 images, attached in source order",
              "Zero import errors across every seller and gallery",
              "An independent export check: SKUs, image order, prices, currencies and specifications all reconciled",
            ],
          },
        ],
      },
      {
        heading: "Safe to publish",
        body: [
          "Importing is one thing; going public is another. I built a launch-tools plugin that inspects listings before they're published, holds anything incomplete for review, and has its own automated safety tests. On the front end, I fixed the theme's gallery overflow and the phone layout of the shop, checked at a 375-pixel width.",
        ],
      },
    ],
    takeaway:
      "Marketplaces live or die on the quality of their listings. If you're launching with many sellers and a big catalogue, a careful import with real verification saves months of support later. Watch Project 21 is at watch-project21.com.",
  },
  {
    slug: "b2b-fashion-supply-store-woocommerce",
    title: "One store for retail and B2B: building ODMS's fashion and uniform catalogue",
    metaTitle: "A Retail + B2B Fashion Store on WooCommerce",
    description:
      "How ODMS sells evening wear, bridal, shoes and bulk uniforms from one WooCommerce store, with 1,000+ products imported from supplier spreadsheets.",
    published: "2026-12-05",
    project: "odms",
    services: ["ecommerce-development", "wordpress-development"],
    tags: ["WooCommerce", "B2B", "Fashion", "Dropshipping", "CSV import"],
    intro:
      "ODMS supplies evening and bridal wear, men's suits, shoes, handbags and jewelry, plus uniforms in bulk for businesses. It ships to the US, Canada, the UK, Europe and India, and needed one store that works for a single shopper and a company ordering fifty sets of scrubs.",
    sections: [
      {
        heading: "Two kinds of buyer, one catalogue",
        body: [
          "Retail shoppers browse by look and occasion; business buyers want specifications and quantity pricing. The store keeps one catalogue and gives each its own path: lifestyle collections for retail, and business pages for bulk and institutional orders with a quote request.",
        ],
      },
      {
        heading: "Supplier spreadsheets in, clean products out",
        body: [
          "Products came from several suppliers, each with its own spreadsheet format. I mapped them into WooCommerce's import format, cleaned categories and attributes, and imported more than 1,000 products from the mixed lists.",
          "Two dropshipping hubs got their own catalogues: beauty products with per-product consultant links, and medical scrubs. Each was checked against the client's review sheet before import.",
        ],
      },
      {
        heading: "What makes it work",
        body: [
          {
            list: [
              "Category structure planned around how buyers shop, not supplier names",
              "Retail and Business switch in the header, so each buyer sees the right path",
              "Secure checkout with cards and wallets, plus quote requests for bulk",
            ],
          },
        ],
      },
    ],
    takeaway:
      "If you sell to both consumers and businesses, you don't need two websites. A well-structured WooCommerce store can serve both without confusing either. ODMS is live at odmsl.com.",
  },
  {
    slug: "visa-landing-page-elementor-conversion",
    title: "Designing a visa landing page that turns worry into applications",
    metaTitle: "A High-Converting Visa Landing Page in Elementor",
    description:
      "How the Schengen Simplified France visa page answers applicants' questions in order, with a sticky pay-now bar, fee breakdown and FAQs, built in Elementor.",
    published: "2026-12-05",
    project: "schengen-simplified",
    services: ["website-development", "wordpress-development"],
    tags: ["Elementor", "Landing page", "Travel", "Conversion", "WordPress"],
    intro:
      "Visa applicants arrive anxious. They want to know which visa they need, what documents to bring, what it costs and what happens if they're refused. A visa consultancy asked me to redesign its France visa page so it answers those questions in order and makes the next step obvious.",
    sections: [
      {
        heading: "Answer questions in the order people ask them",
        body: [
          "The page opens with the essentials: visa type, the countries it covers and the maximum stay, with one clear call to check required documents. Section tabs then let applicants jump straight to what they need:",
          {
            list: ["Visa details and documents", "Government fee breakdown", "Why choose the service, and reviews", "The process step by step", "Add-ons and FAQs"],
          },
        ],
      },
      {
        heading: "Keep the next step in view",
        body: [
          "A sticky bar at the bottom shows the upfront price, the refund promise and an eligibility check, so an applicant can act the moment they're convinced, wherever they are on the page.",
        ],
      },
      {
        heading: "Premium, but still editable",
        body: [
          "The black-and-gold design gives the service a premium feel. I generated the page from a structured content file, so it can be rebuilt consistently, while every heading, colour and section stays editable in Elementor. A small effects layer adds light scroll animations without touching content.",
        ],
      },
    ],
    takeaway:
      "A landing page sells when it removes doubt step by step and never hides the call to action. If your service needs to reassure before it can sell, I can design the page around your customers' real questions. See it at desiresoftsolution.com/sgvisa/france-visa-new/.",
  },
  {
    slug: "wordpress-news-site-speed-security-audit",
    title: "Fixing a WordPress news site someone else built: a 56-point audit",
    metaTitle: "WordPress Speed, Security & Accessibility Audit",
    description:
      "How Business Review Live's news site went from 82 to 95 desktop speed on its News page and 100 accessibility, through a careful audit and safe fixes.",
    published: "2026-12-05",
    project: "business-review-live",
    services: ["wordpress-development"],
    tags: ["WordPress", "Performance", "Security", "Accessibility", "Audit"],
    intro:
      "Business Review Live publishes business news and founder interviews. The site was built by another team, had grown slow, and carried outdated plugins. The owner needed it faster and safer without breaking a live publication.",
    sections: [
      {
        heading: "Audit first, with backups",
        body: [
          "I started with a full audit and a written action plan of 56 items, covering speed, security, plugins, accessibility, hosting and content. Before any change, I took full backups of the database, plugins and themes, and recorded the before state of every setting I touched.",
        ],
      },
      {
        heading: "What changed",
        body: [
          {
            list: [
              "Fonts served from the site itself instead of Google Fonts",
              "The News page preloads its lead image, using the first story actually rendered",
              "The About video loads lazily, with a descriptive title",
              "Heading order fixed on the separate mobile homepage",
              "Larger tap targets for footer links on phones, with no horizontal overflow",
              "Plugin and security updates, including Contact Form 7",
            ],
          },
        ],
      },
      {
        heading: "Measured results",
        body: [
          "The News page's desktop speed score rose from 82 to 95, confirmed in a later capture. The checked homepage and article pages reached 100 for accessibility on mobile and desktop. Items that need hosting access or the owner's accounts are left in a clear status list, not quietly marked done.",
        ],
      },
    ],
    takeaway:
      "You don't need a rebuild to fix a slow, ageing WordPress site. A careful audit and safe, reversible fixes can get you most of the way. If you inherited a site, I can audit it and fix it by the hour. Business Review Live is at businessreviewlive.com.",
  },
  {
    slug: "online-pharmacy-dead-link-audit",
    title: "Cleaning up dead links on an online pharmacy, page by page",
    metaTitle: "Finding and Fixing Dead Links on a WordPress Site",
    description:
      "How 462 links on Mediplus Berlin's information pages were audited and 72 dead links removed, with every change checked live and left editable in Elementor.",
    published: "2026-12-05",
    project: "mediplus-berlin",
    services: ["wordpress-development"],
    tags: ["WordPress", "Elementor", "SEO", "Audit", "Python"],
    intro:
      "Mediplus Berlin is an online pharmacy serving Berlin and the rest of Germany. Its information pages and health articles were full of links that went nowhere, a frustration for visitors and a quality signal search engines notice.",
    sections: [
      {
        heading: "Measure the whole problem",
        body: [
          "A Python script crawled 13 information pages and 17 posts. It recorded 462 link occurrences and checked 72 unique URLs. Every source page returned a working response and no destination was a confirmed 404, but 72 links pointed only at #: social icons, image links and buttons left over from the theme demo.",
        ],
      },
      {
        heading: "Fix it where the client edits",
        body: [
          "I removed the 72 inactive links through Elementor's normal editing and publishing, not by editing the database, so the pages stay exactly as editable as before. The biggest clean-ups were 36 dummy social links on the team page and 20 on an About page.",
          "Each changed page was checked live afterwards, with zero remaining # links in its main content, and screenshots saved as proof.",
        ],
      },
      {
        heading: "Honest about the limits",
        body: [
          "Some external links, like LinkedIn share URLs and theme demo pages, refuse automated checks. Rather than guess, the report lists them as unverified, so the client knows exactly what was proven and what wasn't.",
        ],
      },
    ],
    takeaway:
      "Small quality problems add up: dead links, empty buttons and leftovers from a theme demo make a site feel unfinished. A focused clean-up is fast and affordable. Mediplus Berlin is at mediplus-berlin.de.",
  },
];
