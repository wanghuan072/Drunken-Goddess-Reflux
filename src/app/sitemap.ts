import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/site";
import { sitemapPaths, modifiedDate } from "@/seo/indexing";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...sitemapPaths].sort().map(path=>({url:new URL(path,siteUrl).href,lastModified:modifiedDate(path)}));
}
