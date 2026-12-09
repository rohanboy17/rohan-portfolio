import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { profile, categories, categoryOf } from "@/content/profile";
import { articles, readingMinutes, formatDate } from "@/content/articles";
import { Item, Stagger } from "@/components/site/MotionPrimitives";
import QuoteCta from "@/components/site/QuoteCta";
import JsonLd, { breadcrumbs } from "@/components/site/JsonLd";
import { shareMetadata } from "@/lib/seo";

const title = `Website & App Case Studies: Build Stories by ${profile.name}`;
const description = `${articles.length} case studies of real websites, online stores, SaaS and apps for clients in the US, UK, Germany and beyond: the problem, the build, the result.`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blog" },
  ...shareMetadata({ title, description, path: "/blog" }),
};

export default function BlogIndex() {
  const posts = [...articles].sort((a, b) => b.published.localeCompare(a.published));
  const projectOf = (slug: string) => profile.projects.find((p) => p.slug === slug);
  const posterOf = (slug: string) => projectOf(slug)?.poster;
  // Grouped by what was built, so a visitor jumps straight to work like theirs (no client JS).
  const groups = categories
    .map((c) => ({ ...c, posts: posts.filter((a) => { const p = projectOf(a.project); return p && categoryOf(p).slug === c.slug; }) }))
    .filter((g) => g.posts.length);

  return (
    <div className="px-4 pb-24 pt-28 sm:px-6 sm:pt-36">
      <JsonLd data={breadcrumbs([["Blog", "/blog"]])} />
      <div className="mx-auto max-w-6xl">
        <Link prefetch={false} href="/" className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition hover:text-white">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <header className="mx-auto mt-8 max-w-2xl text-center sm:mx-0 sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-lilac">Blog</p>
          <h1 className="mt-3 text-balance font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">Build stories.</h1>
          <p className="mt-4 text-pretty text-lg text-muted">
            Real client projects, told plainly: what the business needed, how I built it and what it does now. Find a
            project like yours, see how it was solved, then get a fixed quote for your own.
          </p>
        </header>

        <nav aria-label="Story types" className="rail -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {groups.map((g) => (
            <a key={g.slug} href={`#${g.slug}`} className="clay inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition hover:bg-white/10">
              {g.short} <span className="text-muted">{g.posts.length}</span>
            </a>
          ))}
        </nav>

        {groups.map((g) => (
        <section key={g.slug} id={g.slug} className="mt-14 scroll-mt-28">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{g.title}</h2>
            <Link prefetch={false} href={`/work/${g.slug}`} className="text-sm font-semibold text-lilac hover:underline">
              See all {g.short.toLowerCase()} projects →
            </Link>
          </div>

        <Stagger className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4">
          {g.posts.map((a, i) => {
            const poster = posterOf(a.project);
            return (
              <Item key={a.slug} className="h-full">
                <Link prefetch={false} href={`/blog/${a.slug}`} className="clay group flex h-full items-center gap-3 overflow-hidden rounded-3xl p-3 transition hover:-translate-y-0.5 sm:flex-col sm:items-stretch sm:gap-0 sm:rounded-[28px]">
                  {poster ? (
                    <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl border border-line sm:aspect-[16/9] sm:w-auto sm:rounded-[22px]">
                      <Image src={poster} alt="" fill priority={i < 2 && g === groups[0]} sizes="(min-width: 640px) 560px, 96px" className="object-cover object-top transition duration-500 group-hover:scale-[1.02]" />
                    </div>
                  ) : null}
                  <div className="flex min-w-0 flex-1 flex-col sm:px-2 sm:pb-2 sm:pt-4">
                    <p className="text-xs text-muted">
                      {formatDate(a.published)} · {readingMinutes(a)} min read
                    </p>
                    <h3 className="mt-1 text-balance font-display text-base font-semibold leading-snug sm:mt-2 sm:text-xl">{a.title}</h3>
                    <p className="mt-2 hidden text-pretty text-sm leading-relaxed text-muted sm:block">{a.description}</p>
                    <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex">
                      {a.tags.slice(0, 4).map((t) => (
                        <li key={t} className="rounded-full border border-line bg-white/5 px-2.5 py-1 text-xs text-white/80">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-semibold text-lilac sm:pt-5">
                      Read the story <ArrowUpRight size={15} />
                    </p>
                  </div>
                </Link>
              </Item>
            );
          })}
        </Stagger>
        </section>
        ))}

        <QuoteCta title="Planning something similar?" />
      </div>
    </div>
  );
}
