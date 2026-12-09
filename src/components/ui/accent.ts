import type { Accent } from "@/content/profile";

// Full class strings so Tailwind can see them at build time.
// Colour restraint: every accent renders in the one brand colour (lilac) with neutral surfaces.
// Content still names an accent per item, so a future palette change stays a one-file edit.
const one = { text: "text-lilac", bg: "bg-lilac", soft: "bg-white/[0.04]", border: "border-white/10", hex: "#c4b5fd", from: "from-white/[0.05]" };

export const accentStyles: Record<
  Accent,
  { text: string; bg: string; soft: string; border: string; hex: string; from: string }
> = { lilac: one, peach: one, mint: one, sky: one, pink: one, butter: one };
