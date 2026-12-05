import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { pages } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const priority: Record<string, number> = {
    "/": 1,
    "/tjansten": 0.9,
    "/marknaden": 0.8,
    "/kontakt": 0.8,
    "/om-oss": 0.6,
    "/integritetspolicy": 0.2,
  };
  return Object.values(pages).map((p) => ({
    url: `${siteUrl}${p.path === "/" ? "" : p.path}`,
    changeFrequency: "monthly",
    priority: priority[p.path] ?? 0.5,
  }));
}
