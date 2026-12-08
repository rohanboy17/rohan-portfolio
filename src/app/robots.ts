import type { MetadataRoute } from "next";
import { profile } from "@/content/profile";

export default function robots(): MetadataRoute.Robots {
  return {
    // /work?industry=…&sector=… are filter views of /work (canonical /work); crawling each
    // combination wastes crawl budget, which Bing flagged as "limited crawl capacity".
    rules: { userAgent: "*", allow: "/", disallow: ["/api", "/work?"] },
    sitemap: `${profile.siteUrl}/sitemap.xml`,
  };
}
