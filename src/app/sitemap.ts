import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/project", "/projects", "/contact"].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: "2026-11-30T00:00:00Z",
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.8,
  }));
}
