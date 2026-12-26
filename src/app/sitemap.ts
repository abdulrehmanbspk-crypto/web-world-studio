import type { MetadataRoute } from "next";
import { CONTACT_CONFIG } from "@/config/contact";
import { INSIGHTS } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CONTACT_CONFIG.domain;
  const now = new Date("2026-12-26");

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/cart",
    "/quote",
    "/capabilities",
    "/about",
    "/insights",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/refund-policy",
    "/cookie-policy",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: (path === "" || path === "/services" || path === "/work"
      ? "weekly"
      : "monthly") as "weekly" | "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.9 : 0.8,
  }));

  const insightRoutes = INSIGHTS.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...insightRoutes];
}
