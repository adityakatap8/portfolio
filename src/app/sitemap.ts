import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/profile";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects/anuvu/", "/projects/mediashippers/"].map(route => ({ url: `${siteConfig.url}${route}`, changeFrequency: "monthly", priority: route === "/" ? 1 : 0.8 }));
}
