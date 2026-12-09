import { getStats } from "@/content/profile";
import MetricCounter from "@/components/site/MetricCounter";
import { Reveal } from "@/components/site/MotionPrimitives";

/** One quiet panel split by hairlines: big figures, small labels. */
export default function Stats() {
  return (
    <section aria-label="Quick stats" className="px-4 sm:px-6">
      <Reveal className="mx-auto max-w-6xl">
        <dl className="clay grid grid-cols-2 overflow-hidden rounded-[24px] lg:grid-cols-4">
          {getStats().map((s, i) => (
            <div
              key={s.label}
              className={[
                "flex flex-col gap-1.5 px-5 py-6 sm:px-8 sm:py-8",
                i % 2 === 1 ? "border-l border-white/[0.07]" : "",
                i >= 2 ? "border-t border-white/[0.07] lg:border-t-0" : "",
                i === 2 ? "lg:border-l" : "",
              ].join(" ")}
            >
              <dt className="order-2 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
              <dd className="order-1 font-display text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
                <MetricCounter value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
