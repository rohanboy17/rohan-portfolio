import { workModels } from "@/content/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import Clip3D from "@/components/ui/Clip3D";
import ProcessSteps from "@/components/site/ProcessSteps";
import { Item, Stagger } from "@/components/site/MotionPrimitives";

/** "How we can work together" (per project / weekly / start small), then the four steps. */
export default function WorkTogether() {
  return (
    <section id="work-together" className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="How we can work together"
          title="Per project or weekly. Your choice."
          description="No long contracts. The price is always agreed before any work starts."
        />
        <Stagger className="swipe-sm mt-10 grid gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
          {workModels.map((m) => (
            <Item key={m.title} className="h-full">
              <div className="clay h-full rounded-[28px] p-6">
                <Clip3D name={m.clip} size={48} className="h-11 w-11" />
                <h3 className="mt-4 font-display text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted">{m.body}</p>
              </div>
            </Item>
          ))}
        </Stagger>

        <h3 className="mt-16 font-display text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h3>
        <div className="mt-6">
          <ProcessSteps />
        </div>
      </div>
    </section>
  );
}
