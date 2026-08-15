import type { MetadataRoute } from "next";
import { SITE_URL } from "../lib/site-content";

const routes = [
  "",
  "/guides/getting-started",
  "/guides/core-gameplay-loop",
  "/guides/progression",
  "/guides/common-mistakes",
  "/faq",
  "/glossary",
  "/sources",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-08-15T00:00:00+08:00");
  return routes.map((route, index) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: index === 0 ? "daily" : "weekly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
