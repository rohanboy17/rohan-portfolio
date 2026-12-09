import type { ReactNode } from "react";

/** Card with a quiet hover state: border and background brighten. CSS only, no JavaScript. */
export default function HoverCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[28px] border border-line bg-white/[0.03] transition-colors duration-200 hover:border-lilac/30 hover:bg-white/[0.05] ${className}`}
    >
      {children}
    </div>
  );
}
