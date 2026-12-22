import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { profile, partnerOffers } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import SocialIcon from "@/components/ui/SocialIcon";
import { Item, Stagger } from "@/components/site/MotionPrimitives";

/** WhatsApp chat link with its own opening message. */
const whatsappWith = (text: string) => `${profile.whatsapp.split("?")[0]}?text=${encodeURIComponent(text)}`;

/** The two offers from my outreach: white-label work for agencies, and an online store for product businesses. */
export default function PartnerOffers() {
  return (
    <section id="partners" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Who I work with"
          title="A development partner for agencies and businesses."
          description="Not a one-off hire. I take the work off your plate and stay responsible for it."
        />

        <Stagger className="mt-10 grid gap-4 sm:mt-12 lg:grid-cols-2">
          {partnerOffers.map((o) => (
            <Item key={o.id} className="h-full">
              <article id={o.id} className="clay flex h-full scroll-mt-28 flex-col rounded-[28px] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-lilac">{o.eyebrow}</p>
                <h3 className="mt-3 text-balance font-display text-2xl font-semibold sm:text-3xl">{o.title}</h3>
                <p className="mt-3 text-pretty text-muted">{o.body}</p>
                <ul className="mt-6 space-y-3">
                  {o.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-pretty text-white/85">
                      <Check size={18} className="mt-0.5 shrink-0 text-lilac" aria-hidden />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
                  <a
                    href={whatsappWith(o.whatsapp)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold text-ink"
                  >
                    <SocialIcon icon="whatsapp" size={16} /> {o.cta}
                  </a>
                  <Link
                    prefetch={false}
                    href="/contact"
                    className="clay inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition hover:bg-white/10"
                  >
                    Or email me <ArrowRight size={16} />
                  </Link>
                </div>
              </article>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
