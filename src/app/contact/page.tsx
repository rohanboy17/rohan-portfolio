import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { profile, generalFaqs, whyHire } from "@/content/profile";
import Contact from "@/components/sections/Contact";
import ProcessSteps from "@/components/site/ProcessSteps";
import Faq from "@/components/site/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Clip3D from "@/components/ui/Clip3D";
import JsonLd, { breadcrumbs, faqPage } from "@/components/site/JsonLd";
import { shareMetadata } from "@/lib/seo";

const title = `Contact ${profile.name}: Free Mockup, Reply in 4 Hours`;
const description =
  "Tell me what you need: a website, online store, app, SEO, automation. Free mockup in 3–4 working hours or a small task to start. Reply in 4 working hours.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/contact" },
  ...shareMetadata({ title, description, path: "/contact" }),
};

const hours = profile.demoOffer.smallPrint.split(" · ")[0];
const timeZone = whyHire.find((w) => w.title === "Your time zone")?.body;
const payments = generalFaqs.find((f) => f.q === "How do payments work?");

const contactFaqs = [
  {
    q: "How quickly will you reply?",
    a: `Within 4 working hours, and you get a fixed quote within 24 hours of sharing your project details. I'm available ${hours}.`,
  },
  {
    q: "Is the quote free?",
    a: "Yes. The call and the quote are free, with no obligation. I can also make a free mockup of your homepage or online store, using your own products, in 3–4 working hours, so you can see the quality before you decide.",
  },
  {
    q: "What should I put in my message?",
    a: "What you want to build, who it's for, the features you need, your deadline and links to sites you like. A rough budget helps me suggest per project or weekly, but it's optional.",
  },
  ...(timeZone ? [{ q: "Which time zones do you work with?", a: timeZone }] : []),
  ...(payments ? [payments] : []),
];

export default function ContactPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd
        data={[
          breadcrumbs([["Contact", "/contact"]]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            url: `${profile.siteUrl}/contact`,
            name: title,
            about: { "@id": `${profile.siteUrl}/#business` },
          },
          faqPage(contactFaqs),
        ]}
      />
      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition hover:text-white">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <header className="mt-6 flex flex-col items-center gap-5 text-center sm:flex-row-reverse sm:items-end sm:justify-between sm:text-left">
            <Clip3D name="mail" size={120} className="h-14 w-14 sm:h-16 sm:w-16" />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lilac">Contact</p>
              <h1 className="mt-3 text-balance font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
                Tell me what you need. Start small.
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted sm:mx-0">
                I reply within 4 working hours, and within 24 hours you get ideas, a timeline and a price: per project or weekly. Ask for a free mockup of your
                homepage or store, or send one small task to start with.
              </p>
            </div>
          </header>
        </div>
      </div>

      <Contact inPage />

      <div className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <section>
            <SectionHeading eyebrow="What happens next" title="Four simple steps." />
            <div className="mt-10">
              <ProcessSteps />
            </div>
          </section>
          <section className="mt-20">
            <SectionHeading eyebrow="FAQ" title="Before you get in touch." />
            <div className="mt-10">
              <Faq items={contactFaqs} />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
