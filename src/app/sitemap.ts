import type { MetadataRoute } from "next";
import { INSIGHTS } from "@/data/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://webworldstudio.com";
  const now = new Date("2026-12-25");

  const staticRoutes = [
    "",
    "/work",
    "/services",
    "/capabilities",
    "/about",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: (path === "" || path === "/services"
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
