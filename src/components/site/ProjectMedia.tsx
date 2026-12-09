"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { useLite, useReducedMotion } from "@/lib/media";
import type { MediaProject } from "@/lib/media-props";
import { accentStyles } from "@/components/ui/accent";
import Clip3D from "@/components/ui/Clip3D";

/**
 * Browser-framed project preview: the poster, or a 3D clip-art cover without one. The muted demo
 * loop plays only on request (hover with a mouse, or the Preview button), so a page full of cards
 * never downloads and decodes several videos at once. It pauses again once it leaves the screen.
 */
export default function ProjectMedia({ project, priority = false }: { project: MediaProject; priority?: boolean }) {
  const reduce = useReducedMotion();
  // Phones and low-end devices: no hover preview, only the tap button.
  const lite = useLite();
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const a = accentStyles[project.accent];
  const host = project.liveUrl ? new URL(project.liveUrl).host : (project.mediaLabel ?? "Private build · launching soon");

  const play = () => {
    ref.current?.play().then(() => setPlaying(true)).catch(() => {});
  };
  const stop = () => {
    ref.current?.pause();
    setPlaying(false);
  };

  // A preview started by tap keeps running only while it is on screen.
  useEffect(() => {
    const video = ref.current;
    if (!video || !playing) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) return;
      video.pause();
      setPlaying(false);
    });
    io.observe(video);
    return () => io.disconnect();
  }, [playing]);

  const hoverable = !!project.video && !reduce && !lite;

  return (
    <div
      className={clsx("overflow-hidden rounded-[24px] border bg-ink", a.border)}
      onPointerEnter={hoverable ? (e) => e.pointerType === "mouse" && play() : undefined}
      onPointerLeave={hoverable ? stop : undefined}
    >
      <div className="flex items-center gap-2 border-b border-line bg-white/[0.03] px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-full bg-white/5 px-3 py-0.5 text-xs text-muted">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.poster ? (
          <Image
            src={project.poster}
            alt={`${project.title} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 560px, (min-width: 640px) 90vw, 86vw"
            className={clsx("object-cover object-top transition-opacity duration-300", playing && "opacity-0")}
          />
        ) : (
          <div className={clsx("absolute inset-0 grid place-items-center bg-gradient-to-br to-transparent", a.from)}>
            <Clip3D name={project.clip} size={160} className="h-32 w-32 sm:h-40 sm:w-40" />
          </div>
        )}
        {project.video && !reduce ? (
          <video
            ref={ref}
            src={project.video}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        ) : null}
        {project.video && !reduce && !playing ? (
          <button
            type="button"
            onClick={play}
            aria-label={`Play ${project.title} preview`}
            className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white"
          >
            ▶ Preview
          </button>
        ) : null}
      </div>
    </div>
  );
}
