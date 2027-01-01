import type { MetadataRoute } from "next";
import { openPaths, siteUrl } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return openPaths.map((path) => ({ url: siteUrl + path }));
}
