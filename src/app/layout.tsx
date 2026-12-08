import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile, services } from "@/content/profile";
import { plans, suites, ongoingPlans, formatUsd } from "@/content/pricing";
import JsonLd from "@/components/site/JsonLd";
import { siteNav } from "@/lib/nav";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import RevealObserver from "@/components/site/RevealObserver";
import FloatingContact from "@/components/site/FloatingContact";
import PageLoader from "@/components/site/PageLoader";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Analytics from "@/components/site/Analytics";
import DevVitals from "@/components/site/DevVitals";
import { CustomCursor } from "@/components/ui/CustomCursor";

// Body text uses the device's own UI font (Roboto, San Francisco, Segoe UI): it looks like
// Inter and costs nothing to download. Headings keep Space Grotesk, self-hosted as a
// latin-only file: next/font/google also declares latin-ext, which the ₹ sign (U+20B9)
// pulled in on every page. Without it, ₹ renders in the metric-matched Arial fallback.
const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  weight: "300 700",
  variable: "--font-space-grotesk",
  display: "swap",
  adjustFontFallback: "Arial",
});

const title = profile.seo.title;
const description = profile.seo.description;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [profile.name, ...profile.seo.keywords],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: profile.siteUrl, siteName: profile.name, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image", title, description, creator: "@rohan_boy_17" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  verification: profile.seo.googleSiteVerification ? { google: profile.seo.googleSiteVerification } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0b0b12",
};

const sameAs = profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href);

// Cheapest to dearest regular plan price on /pricing, e.g. "$12 – $7,499", shown by search engines
// for the business. Prices are set in dollars; rupees follow the day's rate.
const usdPrices = [...plans, ...suites, ...ongoingPlans].map((p) => p.usd);
const priceRange = `${formatUsd(Math.min(...usdPrices))} – ${formatUsd(Math.max(...usdPrices))}`;

const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${profile.siteUrl}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    description: profile.seo.description,
    url: profile.siteUrl,
    email: `mailto:${profile.email}`,
    telephone: profile.phoneHref.replace("tel:", ""),
    image: profile.photo ? `${profile.siteUrl}${profile.photo}` : undefined,
    address: { "@type": "PostalAddress", addressRegion: "West Bengal", addressCountry: "IN" },
    alumniOf: profile.education.map((e) => ({ "@type": "EducationalOrganization", name: e.org })),
    knowsLanguage: profile.spokenLanguages,
    sameAs,
    knowsAbout: profile.skills.flatMap((g) => g.items.map((i) => i.name)),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${profile.siteUrl}/#business`,
    name: `${profile.name} — Web & Mobile App Development`,
    description: profile.seo.description,
    url: profile.siteUrl,
    logo: `${profile.siteUrl}/icon-512.png`,
    image: `${profile.siteUrl}/opengraph-image`,
    email: profile.email,
    telephone: profile.phoneHref.replace("tel:", ""),
    founder: { "@id": `${profile.siteUrl}/#person` },
    address: { "@type": "PostalAddress", addressRegion: "West Bengal", addressCountry: "IN" },
    // Local searches (Kolkata, West Bengal) first; the work itself is done for clients anywhere.
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "City", name: "Howrah" },
      { "@type": "AdministrativeArea", name: "West Bengal" },
      { "@type": "Country", name: "India" },
      "Worldwide",
    ],
    priceRange,
    availableLanguage: profile.spokenLanguages,
    sameAs,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Development services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, url: `${profile.siteUrl}/services/${s.slug}` },
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${profile.siteUrl}/#website`,
    name: profile.name,
    url: profile.siteUrl,
    publisher: { "@id": `${profile.siteUrl}/#person` },
    inLanguage: "en",
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class before React hydrates.
    <html lang="en" className={`${spaceGrotesk.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Lets CSS hide not-yet-revealed sections only when JS is running (no-JS visitors see everything). */}
        {/* data-loading="page" shows the top loading bar until the window load event (see PageLoader). */}
        {/* "lite" = phones, touch screens, low-end devices, Data Saver or reduced motion: CSS and
            components drop the costly effects (blur, grain, floating art, autoplay video). Set before
            first paint so nothing flashes. */}
        {/* data-currency picks ₹ or $ for <Price>: the visitor's saved choice, else rupees for an
            Indian timezone and dollars for everyone else. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var d=document.documentElement,n=navigator;d.classList.add('js');d.dataset.loading='page';var done=function(){if(d.dataset.loading==='page')delete d.dataset.loading};addEventListener('load',done);setTimeout(done,15000);try{if(matchMedia('(hover: none), (pointer: coarse), (max-width: 767px), (prefers-reduced-motion: reduce)').matches||(n.deviceMemory&&n.deviceMemory<=4)||(n.hardwareConcurrency&&n.hardwareConcurrency<=4)||(n.connection&&n.connection.saveData))d.classList.add('lite')}catch(e){}var c=null;try{c=localStorage.getItem('currency')}catch(e){}if(c!=='inr'&&c!=='usd'){var z='';try{z=Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){}c=/^Asia\\/(Kolkata|Calcutta)$/.test(z)?'inr':'usd'}d.dataset.currency=c})()",
          }}
        />
      </head>
      <body className="relative min-h-screen overflow-x-clip">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-lilac focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <PageLoader />
        <div id="top-sentinel" aria-hidden className="pointer-events-none absolute left-0 top-0 h-3 w-px" />
        <div aria-hidden className="aurora pointer-events-none fixed inset-0 z-0" />
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-0" />
        <div className="relative z-10 flex min-h-screen flex-col">
          <SiteHeader name={profile.name} firstName={profile.firstName} resumeUrl={profile.resumeUrl || undefined} nav={siteNav()} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
        <FloatingContact />
        <CustomCursor />
        <SmoothScroll />
        <RevealObserver />
        <Analytics />
        <DevVitals />
        <JsonLd data={siteJsonLd} />
      </body>
    </html>
  );
}
