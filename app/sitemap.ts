import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { NAV } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ["/", ...NAV.map((n) => n.href)];
  return routes.map((path) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: now,
    changeFrequency: path === "/specials" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
