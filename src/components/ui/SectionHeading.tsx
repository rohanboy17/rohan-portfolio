import { Reveal } from "@/components/site/MotionPrimitives";

/** Centred on phones, left-aligned from `sm` up. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal>
      <div className="text-center sm:text-left">
        <div className="mx-auto max-w-2xl sm:mx-0">
          <p className="text-xs font-medium uppercase tracking-[0.24em] text-lilac/90">{eyebrow}</p>
          <h2 className="mt-3 text-balance font-display text-3xl font-medium tracking-[-0.025em] text-white sm:text-5xl">
            {title}
          </h2>
          {description ? (
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-muted sm:mx-0 sm:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}
