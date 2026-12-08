import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { profile, services } from "@/content/profile";
import { articles } from "@/content/articles";
import { plans, formatInr, launchOffer, offerActive, offerPrice, everyPlan } from "@/content/pricing";
import { inrPerUsd, inrFromUsd } from "@/lib/fx";
import Clip3D from "@/components/ui/Clip3D";
import SectionHeading from "@/components/ui/SectionHeading";
import { CompactCard, MiniCard } from "@/components/site/ProjectCard";
import { Item, Reveal, Stagger } from "@/components/site/MotionPrimitives";
import Faq from "@/components/site/Faq";
import QuoteCta from "@/components/site/QuoteCta";
import { OfferBadge } from "@/components/site/Price";
import JsonLd, { breadcrumbs, faqPage } from "@/components/site/JsonLd";
import { shareMetadata } from "@/lib/seo";

// Local landing page for "web developer / website designer in Kolkata" searches.
// Only real Kolkata and India work is listed; nothing here claims an office address.
const path = "/web-developer-kolkata";
const title = "Freelance Web Developer & Website Designer in Kolkata";
const description =
  "Website designer and developer for Kolkata businesses: fast business sites, Shopify & WooCommerce stores and apps, priced in rupees. Free homepage demo.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  ...shareMetadata({ title, description, path }),
};

/** Kolkata clients first, then other Indian clients. */
const localSlugs = ["neuron", "vzyble", "the-kolkata-news", "rupashi-enterprise", "toyco-india", "book-spa"];
const areas = ["Kolkata", "Salt Lake & New Town", "Howrah", "South 24 Parganas", "North 24 Parganas", "Hooghly", "Durgapur & Asansol", "Siliguri"];
const planSlugs = ["launch", "business", "store", "app"];

export default async function KolkataPage() {
  const rate = await inrPerUsd();
  const onOffer = offerActive();
  const inr = (usd: number) => formatInr(inrFromUsd(onOffer ? offerPrice(usd) : usd, rate));
  const plan = (slug: string) => plans.find((p) => p.slug === slug)!;
  const offerNote = onOffer ? ` These are the ${launchOffer.percent}% launch-offer prices, valid until ${launchOffer.endsLabel}.` : "";

  const projects = localSlugs.map((s) => profile.projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const stories = localSlugs
    .map((s) => articles.find((a) => a.project === s))
    .filter((a) => a !== undefined);

  const faqs = [
    {
      q: "How much does a website cost in Kolkata?",
      a: `A Launch website (up to 5 pages) is ${inr(plan("launch").usd)} and a Business website (up to 15 pages, with Google SEO setup and listings) is ${inr(plan("business").usd)}, one-time, with a free domain and hosting for the first year. Online stores start at ${inr(plan("store").usd)} and apps at ${inr(plan("app").usd)}.${offerNote} You see a free homepage demo before you pay anything.`,
    },
    {
      q: "Have you built websites for Kolkata businesses?",
      a: "Yes. NEURON, a neuro-psychiatry clinic; VZYBLE, an AI SEO agency; The Kolkata News, a local news portal; and Rupashi Enterprise, a poultry supplier. Each one is listed on this page with its build story.",
    },
    {
      q: "Can we talk in Bengali or Hindi?",
      a: "Yes. I speak Bengali, Hindi and English, and we can work over WhatsApp, phone or video call, Monday to Saturday, 10 AM to 8 PM IST.",
    },
    {
      q: "How fast can my website go live?",
      a: "A Launch site is live in 2–3 days and a Business site in 4–5 days after you approve the free homepage demo. Online stores and apps take longer, and you get a fixed timeline with the quote.",
    },
    {
      q: "Will my business show up on Google Maps and local search?",
      a: "From the Business plan up, I set up Google Search Console, a sitemap and structured data, and create or fix your Google Business Profile, Bing Places and Apple Maps listings, so people searching near you can find you.",
    },
    {
      q: "How do I pay?",
      a: `${everyPlan.find((e) => e.title === "Pay in parts")!.body} Prices on this page are shown in rupees at the day's exchange rate.`,
    },
  ];

  return (
    <div className="px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <JsonLd
        data={[
          breadcrumbs([["Web developer in Kolkata", path]]),
          faqPage(faqs),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Website design and development in Kolkata",
            serviceType: "Website design and development",
            description,
            url: `${profile.siteUrl}${path}`,
            provider: { "@id": `${profile.siteUrl}/#business` },
            areaServed: [
              { "@type": "City", name: "Kolkata" },
              { "@type": "City", name: "Howrah" },
              { "@type": "AdministrativeArea", name: "West Bengal" },
            ],
            availableLanguage: profile.spokenLanguages,
          },
        ]}
      />
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-col items-center gap-5 text-center sm:flex-row-reverse sm:items-end sm:justify-between sm:text-left">
          <Clip3D name="globe" size={120} float eager className="h-20 w-20 shrink-0 sm:h-28 sm:w-28" />
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lilac">Kolkata · West Bengal</p>
            <h1 className="mt-3 text-balance font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              Freelance web developer in Kolkata
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted sm:mx-0">
              I&apos;m {profile.name}, a website designer and full-stack developer from West Bengal. I build fast business
              websites, Shopify and WooCommerce stores, web apps and Android/iOS apps for Kolkata businesses, priced in
              rupees, with one developer from the first call to launch.
            </p>
            <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                prefetch={false}
                href="/contact"
                className="btn-clay inline-flex min-h-12 items-center gap-2 rounded-full bg-lilac px-6 py-3.5 font-semibold text-ink"
              >
                Get a free homepage demo <ArrowRight size={18} />
              </Link>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="clay inline-flex min-h-12 items-center rounded-full px-6 py-3.5 font-semibold transition hover:bg-white/10"
              >
                WhatsApp {profile.phone}
              </a>
            </div>
          </div>
        </header>

        <section className="mt-20">
          <SectionHeading eyebrow="Local work" title="Websites built for Kolkata and Indian businesses." clip="star" />
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {projects.map((p) => (
              <Item key={p.slug} className="h-full">
                <CompactCard project={p} className="sm:hidden" />
                <MiniCard project={p} className="hidden sm:flex" />
              </Item>
            ))}
          </Stagger>
          {stories.length ? (
            <Reveal>
              <div className="clay mt-6 rounded-[28px] p-6 sm:p-8">
                <h2 className="font-display text-xl font-semibold">How these sites were built</h2>
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {stories.map((a) => (
                    <li key={a.slug}>
                      <Link prefetch={false} href={`/blog/${a.slug}`} className="inline-flex min-h-10 items-center gap-2 text-white/85 transition hover:text-lilac">
                        <ArrowRight size={14} className="shrink-0 text-lilac" /> {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ) : null}
        </section>

        <section className="mt-20">
          <SectionHeading eyebrow="Prices in rupees" title="Website prices for Kolkata businesses." clip="money" />
          <div className="mt-4 flex justify-center sm:justify-start">
            <OfferBadge />
          </div>
          <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {planSlugs.map((slug) => {
              const p = plan(slug);
              return (
                <Item key={slug} className="h-full">
                  <div className="clay flex h-full flex-col rounded-[28px] p-6">
                    <h3 className="font-display text-xl font-semibold">{p.name}</h3>
                    <p className="mt-1 text-sm text-muted">{p.forWho}</p>
                    <p className="mt-auto pt-5 font-display text-3xl font-semibold tracking-tight">
                      {p.from ? <span className="text-sm font-normal text-muted">from </span> : null}
                      {onOffer ? (
                        <>
                          <s className="text-[0.55em] font-normal text-muted">{formatInr(inrFromUsd(p.usd, rate))}</s>{" "}
                        </>
                      ) : null}
                      {inr(p.usd)}
                    </p>
                    <p className="mt-1 text-xs text-muted">{p.priceNote}</p>
                  </div>
                </Item>
              );
            })}
          </Stagger>
          <p className="mt-6 text-center text-sm text-muted sm:text-left">
            Full plan details, care plans and web + app suites are on the{" "}
            <Link prefetch={false} href="/pricing" className="text-lilac underline underline-offset-2">
              pricing page
            </Link>
            .
          </p>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="clay h-full rounded-[28px] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">What I build</h2>
              <ul className="mt-5 space-y-3">
                {services.map((s) => (
                  <li key={s.slug}>
                    <Link prefetch={false} href={`/services/${s.slug}`} className="group flex gap-3 text-white/90 transition hover:text-white">
                      <Check size={18} className="mt-0.5 shrink-0 text-mint" />
                      <span>
                        <span className="font-semibold group-hover:text-lilac">{s.title}</span>
                        <span className="block text-sm text-muted">{s.tagline}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="clay h-full rounded-[28px] p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">Areas I work with</h2>
              <p className="mt-3 text-muted">
                Most work happens over WhatsApp and video calls, so it doesn&apos;t matter where in West Bengal (or the
                world) your business is.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {areas.map((a) => (
                  <li key={a} className="rounded-full border border-line bg-white/5 px-3.5 py-2 text-sm text-white/85">
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </section>

        <section className="mt-20">
          <SectionHeading eyebrow="FAQ" title="Questions Kolkata clients ask." clip="bulb" />
          <div className="mt-10">
            <Faq items={faqs} />
          </div>
        </section>

        <QuoteCta
          title="Planning a website in Kolkata?"
          body="Tell me about your business on WhatsApp or the contact form. Within 24 hours you get a free homepage demo idea and a fixed quote in rupees."
        />
      </div>
    </div>
  );
}
