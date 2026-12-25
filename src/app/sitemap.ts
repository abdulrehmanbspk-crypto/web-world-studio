import type { MetadataRoute } from "next";
import { SERVICES_DATA } from "@/data/services";

export const dynamic = "force-static";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://webwordstudio.com"
).replace(/\/$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/services",
    "/work",
    "/about",
    "/insights",
    "/quote",
  ];
  const serviceRoutes = SERVICES_DATA.map((service) => `/services/${service.slug}`);
  const lastModified = new Date();

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.8,
  }));
}
