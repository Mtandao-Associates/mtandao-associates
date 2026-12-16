import type { MetadataRoute } from "next";
import { services } from "@/data/services";
import { SITE_URL } from "@/lib/site";

// Bump these when page content changes. A fixed date (rather than the build time)
// lets search engines trust lastmod to mean the page really changed.
const CONTENT_UPDATED = new Date("2026-12-16");
const TERMS_UPDATED = new Date("2026-12-16");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 1,
      images: [`${SITE_URL}/logo.png`],
    },
    { url: `${SITE_URL}/services`, lastModified: CONTENT_UPDATED, changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${SITE_URL}${s.image}`],
    })),
    {
      url: `${SITE_URL}/training`,
      lastModified: CONTENT_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${SITE_URL}/training/awareness-training.png`],
    },
    { url: `${SITE_URL}/terms`, lastModified: TERMS_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];
}
