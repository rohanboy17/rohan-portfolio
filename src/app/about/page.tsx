import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Download } from "lucide-react";
import { profile, projectsShipped } from "@/content/profile";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import GitHubActivity from "@/components/sections/GitHubActivity";
import QuoteCta from "@/components/site/QuoteCta";
import Clip3D from "@/components/ui/Clip3D";
import JsonLd, { breadcrumbs } from "@/components/site/JsonLd";
import { shareMetadata } from "@/lib/seo";

// Re-render at most once a day so the GitHub activity stays current.
export const revalidate = 86400;

const title = `About ${profile.name}: Web & App Development Partner`;
const description = `${profile.name}, a development partner in Kolkata, India, with ${projectsShipped} sites and apps shipped for clients in the US, UK, Germany and beyond. How I work, skills and experience.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  ...shareMetadata({ title, description, path: "/about" }),
};

export default function AboutPage() {
  return (
    <div className="pt-28 sm:pt-36">
      <JsonLd
        data={[
          breadcrumbs([["About", "/about"]]),
          {
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            url: `${profile.siteUrl}/about`,
            name: title,
            mainEntity: { "@id": `${profile.siteUrl}/#person` },
          },
        ]}
      />
      <div className="px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition hover:text-white">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <header className="mt-6 flex flex-col items-center gap-5 text-center sm:flex-row-reverse sm:items-end sm:justify-between sm:text-left">
            <Clip3D name="dev" size={120} className="h-14 w-14 sm:h-16 sm:w-16" />
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lilac">About</p>
              <h1 className="mt-3 text-balance font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
                A development partner who stays responsible.
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-lg text-muted sm:mx-0">
                I&apos;m {profile.name}, a full-stack developer in {profile.location}. Agencies use me as an extra developer
                under their brand, and businesses use me as their go-to person for their website, store or app. You talk to
                me from the first message to long after launch.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row">
                <Link
                  prefetch={false}
                  href="/contact"
                  className="btn-primary inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-semibold text-ink"
                >
                  Start with a small task or free mockup <ArrowRight size={18} />
                </Link>
                {profile.resumeUrl ? (
                  <a
                    href={profile.resumeUrl}
                    className="clay inline-flex min-h-11 items-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:bg-white/10"
                  >
                    <Download size={17} /> Download resume
                  </a>
                ) : null}
              </div>
            </div>
          </header>
        </div>
      </div>

      <About />
      <Skills />
      <Experience />
      <GitHubActivity />

      <div className="px-4 pb-24 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <QuoteCta title="Like how I work?" body="Tell me what you need and within 24 hours I'll send ideas, a timeline and a free, fixed quote." />
        </div>
      </div>
    </div>
  );
}
