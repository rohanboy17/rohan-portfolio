import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile } from "@/content/profile";
import { plans, suites, ongoingPlans, pricingFaqs, launchOffer, offerActive, offerPrice, formatUsd } from "@/content/pricing";
import { inrPerUsd, inrFromUsd } from "@/lib/fx";
import Pricing from "@/components/sections/Pricing";
import Faq from "@/components/site/Faq";
import QuoteCta from "@/components/site/QuoteCta";
import SectionHeading from "@/components/ui/SectionHeading";
import JsonLd, { breadcrumbs, faqPage } from "@/components/site/JsonLd";
import { shareMetadata } from "@/lib/seo";

// Built from the plan data so the title and description always match the cards.
const usdOf = (slug: string) => formatUsd([...plans, ...suites].find((p) => p.slug === slug)!.usd);
const title = `Website Development Cost in India 2026 — Sites from ${usdOf("launch")}`;
const description = `Websites from ${usdOf("launch")}, stores ${usdOf("store")}, apps from ${usdOf("app")}, secure web + app suites from ${usdOf("secure-starter")}. ${launchOffer.percent}% off every plan until 31 Dec 2026. Free demo first.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/pricing" },
  ...shareMetadata({ title, description, path: "/pricing" }),
  // Unlisted: reachable by its exact link (shared with clients), but not linked anywhere on the
  // site, not in the sitemap, and kept out of search results. The site itself only offers quotes.
  robots: { index: false, follow: false },
};

export default async function PricingPage() {
  const rate = await inrPerUsd();
  const onOffer = offerActive();
  return (
    <div className="px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <JsonLd
        data={[
          breadcrumbs([["Pricing", "/pricing"]]),
          faqPage(pricingFaqs),
          {
            "@context": "https://schema.org",
            "@type": "OfferCatalog",
            name: "Website, online store, app and secure web + app suite packages",
            // One offer per plan per currency, at the price a client pays today (the launch offer
            // while it runs, valid until its end date). Rupees are converted at the day's rate.
            itemListElement: [...plans, ...suites, ...ongoingPlans].flatMap((p) =>
              (["USD", "INR"] as const).map((currency) => {
                const usd = onOffer ? offerPrice(p.usd) : p.usd;
                const price = String(currency === "USD" ? usd : inrFromUsd(usd, rate));
                // Care plans are billed monthly and Fix & Upgrade hourly.
                const unitCode = p.priceNote === "per month" ? "MON" : p.priceNote === "per hour" ? "HUR" : null;
                return {
                  "@type": "Offer",
                  name: p.name,
                  description: p.forWho,
                  price,
                  priceCurrency: currency,
                  ...(unitCode ? { priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: currency, unitCode } } : {}),
                  ...(onOffer ? { priceValidUntil: launchOffer.endsAt.slice(0, 10) } : {}),
                  url: `${profile.siteUrl}/pricing#plan-${p.slug}`,
                  seller: { "@id": `${profile.siteUrl}/#business` },
                };
              }),
            ),
          },
        ]}
      />
      <div className="mx-auto max-w-6xl">
        <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition hover:text-white">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <header className="mx-auto mt-8 max-w-3xl text-center sm:mx-0 sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lilac">Pricing</p>
          <h1 className="mt-3 text-balance font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
            From a simple website to a secure web + app suite.
          </h1>
          <p className="mt-4 text-pretty text-lg text-muted">
            Custom websites, online stores, apps and secure, custom-designed web + mobile app suites for businesses
            worldwide. Every plan shows what you pay to build it, how long support is free, and what care costs after that.
          </p>
        </header>

        <div className="mt-12">
          <Pricing />
        </div>

        <section className="mt-20">
          <SectionHeading eyebrow="FAQ" title="Pricing questions." />
          <div className="mt-10">
            <Faq items={pricingFaqs} />
          </div>
        </section>

        <QuoteCta title="Not sure which plan fits?" body="Tell me what you need and I'll suggest the right plan, with a fixed quote within 24 hours." />
      </div>
    </div>
  );
}
