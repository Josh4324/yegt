import type { MetadataRoute } from "next";
import { site, focusAreas, articles } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/our-work",
    "/get-involved",
    "/get-involved/member",
    "/get-involved/partner",
    "/get-involved/volunteer",
    "/get-involved/donate",
    "/news",
    "/events",
    "/resources",
    "/contact",
    "/privacy",
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const focus = focusAreas.map((f) => ({
    url: `${site.url}/our-work/${f.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const news = articles.map((a) => ({
    url: `${site.url}/news/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  return [...routes, ...focus, ...news];
}
