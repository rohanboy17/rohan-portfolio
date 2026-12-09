import clsx from "clsx";
import {
  Blocks, Brain, BriefcaseBusiness, ChartLine, Cloud, CodeXml, Coffee, Database, Factory, Flame, Gamepad2,
  Globe, GraduationCap, Hand, HeartPulse, Laptop, Lightbulb, LockKeyhole, Mail, Package, Palette, PartyPopper,
  PawPrint, Plug, Puzzle, Rocket, Settings, ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Sparkles, Star,
  Target, Trophy, Truck, Wallet, Wrench, Zap, type LucideIcon,
} from "lucide-react";
import type { Clip } from "@/content/profile";

const ICONS: Record<Clip, LucideIcon> = {
  laptop: Laptop, rocket: Rocket, sparkles: Sparkles, wave: Hand, fire: Flame, trophy: Trophy, brain: Brain,
  gear: Settings, globe: Globe, coffee: Coffee, bulb: Lightbulb, star: Star, grad: GraduationCap,
  briefcase: BriefcaseBusiness, mail: Mail, bolt: Zap, puzzle: Puzzle, package: Package, cloud: Cloud,
  tools: Wrench, phone: Smartphone, palette: Palette, chart: ChartLine, lock: LockKeyhole, database: Database,
  cart: ShoppingCart, game: Gamepad2, money: Wallet, dev: CodeXml, target: Target, party: PartyPopper,
  shield: ShieldCheck, toy: Blocks, factory: Factory, truck: Truck, dog: PawPrint, plug: Plug,
  health: HeartPulse, bags: ShoppingBag,
};

type Clip3DProps = {
  name: Clip;
  /** Tile size in px, used when `className` doesn't set a width/height. */
  size?: number;
  /** `bare` drops the tile and draws only the icon (for inline use next to text). */
  bare?: boolean;
  className?: string;
  alt?: string;
};

/**
 * Line icon in a hairline tile: the site's icon language. (The name is historical: it used to draw
 * glossy 3D emoji art, replaced in Dec 2026 for a calmer, more premium look.) Server-rendered SVG,
 * no images to download and no client JavaScript.
 */
export default function Clip3D({ name, size = 48, bare = false, className, alt }: Clip3DProps) {
  const Icon = ICONS[name] ?? Sparkles;
  const sized = /(^|\s)(sm:|md:|lg:)?(w|h|size)-/.test(className ?? "");
  const a11y = alt ? { role: "img", "aria-label": alt } : { "aria-hidden": true };

  if (bare) {
    return (
      <span {...a11y} className={clsx("inline-grid shrink-0 place-items-center", !/(^|\s)text-/.test(className ?? "") && "text-white/70", className)} style={sized ? undefined : { width: size, height: size }}>
        <Icon className="h-full w-full" strokeWidth={1.75} />
      </span>
    );
  }

  return (
    <span
      {...a11y}
      className={clsx(
        "inline-grid shrink-0 place-items-center rounded-[28%] border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] text-white/85 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]",
        className,
      )}
      style={sized ? undefined : { width: size, height: size }}
    >
      <Icon className="h-[46%] w-[46%]" strokeWidth={1.5} />
    </span>
  );
}
