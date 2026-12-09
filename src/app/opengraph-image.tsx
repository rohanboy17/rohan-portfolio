import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { CSSProperties } from "react";
import { ImageResponse } from "next/og";
import { getStats, profile } from "@/content/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — Freelance ${profile.heroTitle}`;

async function dataUri(path: string, type: string) {
  const data = await readFile(join(process.cwd(), "public", path));
  return `data:${type};base64,${data.toString("base64")}`;
}

/** A browser window around a real project screenshot, matching the homepage hero. */
function Frame({ src, host, width, style }: { src: string; host: string; width: number; style?: CSSProperties }) {
  const height = Math.round((width * 10) / 16);
  return (
    <div
      style={{
        position: "absolute",
        display: "flex",
        flexDirection: "column",
        width,
        borderRadius: 18,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.12)",
        background: "#0b0b12",
        boxShadow: "0 30px 60px -20px rgba(0,0,0,0.9)",
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 7, padding: "11px 14px", background: "rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{ width: 9, height: 9, borderRadius: 9, background: "rgba(255,255,255,0.18)" }} />
        ))}
        <div style={{ marginLeft: 8, fontSize: 13, color: "rgba(255,255,255,0.45)" }}>{host}</div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} width={width} height={height} alt="" style={{ objectFit: "cover", objectPosition: "top" }} />
    </div>
  );
}

export default async function OpenGraphImage() {
  const front = profile.projects.find((p) => p.slug === "martin-luxury");
  const back = profile.projects.find((p) => p.slug === "routequire");
  const host = (url?: string) => (url ? new URL(url).host : "");
  const [logo, frontShot, backShot] = await Promise.all([
    dataUri("icon-192.png", "image/png"),
    dataUri(front?.poster?.slice(1) ?? "projects/martin-luxury.jpg", "image/jpeg"),
    dataUri(back?.poster?.slice(1) ?? "projects/routequire.jpg", "image/jpeg"),
  ]);

  const shipped = getStats()[1].value;
  const countries = new Set(
    profile.trustedBy.filter((c) => profile.projects.some((p) => p.slug === c.project)).map((c) => c.country),
  ).size;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          color: "white",
          fontFamily: "system-ui, sans-serif",
          background: "radial-gradient(70% 60% at 50% -10%, rgba(196,181,253,0.16), transparent 70%), #0b0b12",
        }}
      >
        {/* Left: who and what */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 0 64px 80px", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, fontWeight: 600 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={44} height={44} alt="" />
            {profile.name}
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: -2, lineHeight: 1.05 }}>Freelance Web &amp;</div>
            <div
              style={{
                fontSize: 64,
                fontWeight: 600,
                letterSpacing: -2,
                lineHeight: 1.1,
                backgroundImage: "linear-gradient(180deg, #ffffff 15%, #c9bdfc)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              App Developer
            </div>
            <div style={{ marginTop: 22, fontSize: 26, lineHeight: 1.4, color: "rgba(244,244,251,0.72)", maxWidth: 520 }}>
              {profile.headline}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 28, fontSize: 20, color: "rgba(244,244,251,0.6)" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 34, fontWeight: 600, color: "white" }}>{shipped}</span> projects shipped
            </div>
            <div style={{ width: 1, height: 28, background: "rgba(255,255,255,0.15)" }} />
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span style={{ fontSize: 34, fontWeight: 600, color: "white" }}>{countries}</span> countries
            </div>
          </div>
        </div>

        {/* Right: real work, bleeding off the edge */}
        <div style={{ display: "flex", position: "relative", flex: 1 }}>
          <Frame src={backShot} host={host(back?.liveUrl)} width={520} style={{ top: 70, left: 120, transform: "rotate(4deg)", opacity: 0.55 }} />
          <Frame src={frontShot} host={host(front?.liveUrl)} width={560} style={{ top: 200, left: 30 }} />
        </div>

        {/* Lilac hairline along the top edge */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(90deg, transparent, #c4b5fd, transparent)" }} />
      </div>
    ),
    size,
  );
}
