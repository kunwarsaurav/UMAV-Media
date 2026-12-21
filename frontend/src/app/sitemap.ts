import type { MetadataRoute } from "next";

const BASE_URL = "https://www.umavmedia.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/services", "/media", "/about", "/contact"];
  const lastModified = new Date("2026-12-17");

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
