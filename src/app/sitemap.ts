import type { MetadataRoute } from "next";
import { profile, categories, services, liveIndustries } from "@/content/profile";
import { articles } from "@/content/articles";

/**
 * The date the site's content last changed. Bump it whenever pages change, so `lastmod` stays
 * honest: Google ignores lastmod values that change on every build.
 */
const CONTENT_UPDATED = new Date("2026-12-08");

/** Newest date of the build stories about a project, else the site date. */
function projectUpdated(slug: string): Date {
  const dates = articles.filter((a) => a.project === slug).map((a) => new Date(a.updated ?? a.published).getTime());
  return dates.length ? new Date(Math.max(...dates, CONTENT_UPDATED.getTime())) : CONTENT_UPDATED;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const at = (path: string, priority: number, lastModified = CONTENT_UPDATED) => ({
    url: `${profile.siteUrl}${path}`,
    lastModified,
    priority,
  });
  return [
    at("", 1),
    at("/services", 0.95),
    ...services.map((s) => at(`/services/${s.slug}`, 0.9)),
    at("/pricing", 0.95),
    at("/web-developer-kolkata", 0.9),
    at("/contact", 0.9),
    at("/about", 0.8),
    at("/work", 0.8),
    at("/industries", 0.85),
    ...liveIndustries.map((i) => at(`/industries/${i.slug}`, 0.85)),
    ...categories.map((c) => at(`/work/${c.slug}`, 0.7)),
    at("/blog", 0.8),
    ...articles.map((a) => at(`/blog/${a.slug}`, 0.75, new Date(a.updated ?? a.published))),
    ...profile.projects.map((p) => ({
      ...at(`/projects/${p.slug}`, p.featured ? 0.8 : 0.6, projectUpdated(p.slug)),
      // Image sitemap: lets Google Images index each project screenshot.
      images: p.poster ? [`${profile.siteUrl}${p.poster}`] : undefined,
    })),
  ];
}
