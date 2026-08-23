import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/how-it-works",
    "/lockers",
    "/send",
    "/receive",
    "/tracking",
    "/business",
    "/host",
    "/pricing",
    "/security",
    "/developers",
    "/returns",
    "/login",
  ];
  return routes.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
  }));
}
