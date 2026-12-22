import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import HeroShowcase from "./HeroShowcase";
import SocialRow from "@/components/ui/SocialRow";
import BrandIcon from "@/components/ui/BrandIcon";
import { HERO_STACK } from "@/lib/icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex items-center overflow-hidden px-4 pb-10 pt-24 sm:px-6 sm:pt-32 lg:min-h-[min(100svh,960px)] lg:pb-16"
    >
      <div aria-hidden className="grid-fade pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {profile.openToWork ? (
            <p className="clay inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-white/90">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mint opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mint" />
              </span>
              {profile.availability}
            </p>
          ) : null}

          <h1 className="mt-6 font-display text-[2.6rem] font-medium leading-[1.04] tracking-[-0.03em] sm:text-6xl lg:text-[3.9rem]">
            <span className="block">Hi, I&apos;m {profile.firstName}.</span>
            <span className="text-gradient mt-1 block">Your development partner.</span>
          </h1>

          <p className="mt-5 max-w-xl text-balance text-lg leading-relaxed text-white/85 sm:text-xl">{profile.headline}</p>
          <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted">{profile.intro}</p>

          {/* Sales first: the two offers from my outreach. The resume lives on /about. */}
          <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3 sm:flex sm:w-auto sm:max-w-none">
            <Link
              prefetch={false}
              href="/contact"
              className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3.5 font-semibold text-ink sm:px-6"
            >
              <span className="sm:hidden">Free mockup</span>
              <span className="hidden sm:inline">Get a free mockup</span>
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/#agencies"
              className="clay inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3.5 font-semibold transition hover:bg-white/10 sm:px-6"
            >
              For agencies
            </Link>
          </div>

          <div className="mt-7 flex flex-col items-center gap-4 text-sm text-muted sm:flex-row lg:items-center">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={16} /> {profile.location} · IST
            </span>
            <span className="hidden h-4 w-px bg-line sm:block" />
            <SocialRow primaryOnly withEmail />
          </div>
        </div>

        <div className="relative mx-auto mt-6 w-full max-w-[400px] sm:max-w-[500px] lg:mt-0 lg:max-w-[560px]">
          <HeroShowcase />
          <div role="list" aria-label="Main tech stack" className="clay solid-surface absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
            {HERO_STACK.map(([slug, label]) => (
              <span role="listitem" key={slug}>
                <BrandIcon slug={slug} label={label} size={16} className="text-white/80" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
