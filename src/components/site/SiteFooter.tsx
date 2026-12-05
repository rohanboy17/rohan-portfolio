import Link from "next/link";
import { ArrowUp, ArrowUpRight, Download, MapPin } from "lucide-react";
import { profile } from "@/content/profile";
import SocialIcon from "@/components/ui/SocialIcon";
import Clip3D from "@/components/ui/Clip3D";
import Logo from "@/components/ui/Logo";
import SocialRow from "@/components/ui/SocialRow";
import { siteNav, type NavLink } from "@/lib/nav";

/** Footer link columns, from the same menu as the header (lib/nav.ts). */
function footerColumns(): { title: string; links: NavLink[] }[] {
  const nav = siteNav();
  const menu = (label: string) => nav.find((n) => n.label === label)?.sections ?? [];
  const work = menu("Work");
  return [
    { title: "Services", links: [...menu("Services").flatMap((s) => s.links), { href: "/services", label: "All services" }] },
    { title: "Work", links: work.filter((s) => s.title !== "By industry").flatMap((s) => s.links) },
    { title: "Industries", links: work.find((s) => s.title === "By industry")?.links ?? [] },
    {
      title: "About",
      links: [...menu("About").flatMap((s) => s.links), ...nav.filter((n) => !n.sections).map(({ href, label }) => ({ href, label }))],
    },
  ];
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-8 overflow-hidden border-t border-line">
      {/* Soft glow rising from the bottom edge */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px] bg-[radial-gradient(60%_80%_at_50%_100%,rgb(196_181_253/0.18),transparent_70%)]" />

      <div className="relative mx-auto max-w-6xl px-4 pt-14 sm:px-6 sm:pt-20">
        <div className="grid gap-12 text-center sm:text-left lg:grid-cols-[1.25fr_2.75fr]">
          <div className="flex flex-col items-center sm:items-start">
            <Link prefetch={false} href="/" className="flex items-center gap-3 font-display text-xl font-semibold">
              <Logo size={44} id="logo-footer" />
              {profile.name}
            </Link>
            <p className="mt-4 max-w-sm text-pretty text-muted">
              Freelance web & mobile app developer building fast, polished products for businesses worldwide.
            </p>
            {profile.openToWork ? (
              <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-mint/10 px-3.5 py-1.5 text-sm text-mint">
                <span className="h-2 w-2 rounded-full bg-mint" /> {profile.availability}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap justify-center gap-2 sm:justify-start">
              <Link prefetch={false} href="/contact" className="btn-clay inline-flex items-center gap-1.5 rounded-full bg-lilac px-5 py-2.5 text-sm font-semibold text-ink">
                Get a quote <ArrowUpRight size={15} />
              </Link>
              {profile.resumeUrl ? (
                <a href={profile.resumeUrl} download className="clay inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold">
                  <Download size={15} /> Resume
                </a>
              ) : null}
            </div>

            <ul className="mx-auto mt-8 w-fit space-y-3 text-left sm:mx-0">
              {[
                { label: profile.email, href: `mailto:${profile.email}`, icon: "mail" },
                { label: profile.phone, href: profile.phoneHref, icon: "phone" },
                { label: "Chat on WhatsApp", href: profile.whatsapp, icon: "whatsapp" },
              ].map((c) => (
                <li key={c.icon}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 text-white/80 transition hover:text-white"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/5 transition group-hover:border-lilac/40">
                      <SocialIcon icon={c.icon} size={15} />
                    </span>
                    {c.label}
                  </a>
                </li>
              ))}
              <li className="inline-flex items-center gap-3 text-muted">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white/5">
                  <MapPin size={15} />
                </span>
                {profile.location}
              </li>
            </ul>
            <SocialRow className="mt-5 justify-center sm:justify-start" />
          </div>

          {/* Same menu as the header, as link columns */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-10 text-left sm:grid-cols-4">
            {footerColumns().map((col) => (
              <div key={col.title}>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-muted">{col.title}</p>
                <ul className="mt-3 space-y-0.5">
                  {col.links.map((l) => (
                    <li key={l.href + l.label}>
                      <Link prefetch={false} href={l.href} className="inline-flex min-h-10 items-center text-sm text-white/80 transition hover:text-lilac">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Oversized wordmark */}
        <div aria-hidden className="relative mt-16 select-none sm:mt-20">
          <p className="text-center font-display text-[17vw] font-bold leading-[0.8] tracking-tighter text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.14)] lg:text-[12.5rem]">
            {profile.firstName.toUpperCase()}
          </p>
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
          <Clip3D name="rocket" size={96} float tilt={12} className="absolute right-[6%] top-0 h-14 w-14 sm:h-24 sm:w-24" />
          <Clip3D name="sparkles" size={72} float delay={1} className="absolute left-[8%] top-1/4 h-10 w-10 sm:h-16 sm:w-16" />
        </div>

        <div className="relative flex flex-col items-center gap-4 border-t border-line pb-24 pt-6 text-center sm:pb-6 text-xs text-muted sm:flex-row sm:justify-between sm:text-left">
          <p>
            © {year} {profile.name}. Built with Next.js & Three.js.
            <span className="block sm:inline">
              {" "}
              3D art:{" "}
              <a href="https://github.com/microsoft/fluentui-emoji" className="underline underline-offset-2 hover:text-white">
                Fluent Emoji
              </a>{" "}
              · Icons:{" "}
              <a href="https://simpleicons.org" className="underline underline-offset-2 hover:text-white">
                Simple Icons
              </a>
            </span>
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-4 py-2 text-white/80 transition hover:text-white"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
