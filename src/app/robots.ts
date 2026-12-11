import type { MetadataRoute } from "next";
import { allowIndexing, siteUrl } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {userAgent:"*",allow:"/"},
    ...(allowIndexing?{sitemap:siteUrl+"/sitemap.xml"}:{}),
  };
}
