import Image from "next/image";
import clsx from "clsx";
import { getStats, profile } from "@/content/profile";

// Three real client builds, chosen for range: a luxury storefront, a SaaS platform and a UK store.
const FRONT = "martin-luxury";
const BACK = ["routequire", "sauna-shop"] as const;

function shot(slug: string) {
  const p = profile.projects.find((x) => x.slug === slug);
  if (!p?.poster) return null;
  return { title: p.title, poster: p.poster, host: p.liveUrl ? new URL(p.liveUrl).host : p.title };
}

function Frame({
  slug,
  className,
  priority = false,
  dim = false,
  sizes,
}: {
  slug: string;
  className?: string;
  priority?: boolean;
  /** Back frames sit in shadow: a solid ink veil, not transparency, so frames never show through each other. */
  dim?: boolean;
  sizes: string;
}) {
  const s = shot(slug);
  if (!s) return null;
  return (
    <figure className={clsx("overflow-hidden rounded-2xl border border-white/10 bg-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]", className)}>
      <div className="flex items-center gap-1.5 border-b border-white/[0.06] bg-white/[0.03] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="h-2 w-2 rounded-full bg-white/15" />
        <span className="ml-2 truncate text-[10px] tracking-wide text-white/45">{s.host}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={s.poster} alt={`${s.title} website`} fill priority={priority} sizes={sizes} className="object-cover object-top" />
        {dim ? <div aria-hidden className="absolute inset-0 bg-ink/45" /> : null}
      </div>
    </figure>
  );
}

/**
 * Hero visual: real client work in browser frames instead of decorative art. Static and server-rendered
 * (no client JavaScript); the front frame is the page's largest image, so it loads with priority.
 */
export default function HeroShowcase() {
  const shipped = getStats()[1];
  return (
    <div className="relative aspect-[6/5] w-full">
      <div aria-hidden className="absolute inset-[10%] rounded-full bg-lilac/15 blur-3xl" />
      <Frame slug={BACK[0]} sizes="(min-width: 1024px) 330px, 55vw" dim className="absolute right-0 top-0 w-[64%] rotate-[3deg]" />
      <Frame slug={BACK[1]} sizes="(min-width: 1024px) 330px, 55vw" dim className="absolute left-0 top-[9%] w-[60%] -rotate-[4deg]" />
      <Frame
        slug={FRONT}
        priority
        sizes="(min-width: 1024px) 440px, 80vw"
        className="absolute bottom-[4%] left-1/2 w-[80%] -translate-x-1/2"
      />
      <div className="absolute bottom-[22%] right-0 rounded-2xl border border-white/10 bg-ink/90 px-4 py-3 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.9)] sm:-right-3">
        <p className="font-display text-2xl font-semibold leading-none text-white">{shipped.value}</p>
        <p className="mt-1 text-xs text-muted">{shipped.label.toLowerCase()}</p>
      </div>
    </div>
  );
}
