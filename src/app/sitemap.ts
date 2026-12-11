import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { canonicalPaths, modifiedDate } from "@/seo/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...new Set(canonicalPaths)].sort().map(path=>({url:new URL(path,siteUrl).href,lastModified:modifiedDate(path)}));
}
