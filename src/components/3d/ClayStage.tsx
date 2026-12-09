import clsx from "clsx";
import Clip3D from "@/components/ui/Clip3D";

/**
 * Hero visual: a static clip-art composition. It used to boot a WebGL scene (three.js, ~1 MB of
 * JavaScript) on desktop, which made scrolling stutter on ordinary laptops; this version ships no
 * JavaScript at all. Only the centre laptop moves, with one slow, GPU-only float.
 */
export default function ClayStage({ className }: { className?: string }) {
  return (
    <div aria-hidden className={clsx("relative aspect-square w-full", className)}>
      <div className="absolute inset-[14%] rounded-full bg-lilac/20 blur-3xl" />
      <Clip3D name="laptop" size={260} priority float className="absolute left-1/2 top-1/2 w-[50%] -translate-x-1/2 -translate-y-1/2" />
      <Clip3D name="rocket" size={140} eager tilt={8} className="absolute right-[6%] top-[6%] w-[24%]" />
      <Clip3D name="sparkles" size={110} eager className="absolute left-[8%] top-[10%] w-[18%]" />
      <Clip3D name="database" size={110} eager className="absolute bottom-[8%] right-[10%] w-[18%]" />
      <Clip3D name="bolt" size={100} eager tilt={-10} className="absolute bottom-[10%] left-[10%] w-[16%]" />
    </div>
  );
}
