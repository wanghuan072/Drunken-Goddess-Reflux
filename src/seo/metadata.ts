import type { Metadata } from "next";
import { allowIndexing, name, siteUrl, socialImage } from "@/config/site";

export function pageMetadata(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  const url = new URL(path, siteUrl).href;
  const image = {url:siteUrl+socialImage,width:1200,height:630,alt:"Drunken Goddess Reflux independent fan site, with a ruby goblet and playing cards"};
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: { index: allowIndexing, follow: true },
    openGraph: {
      type, siteName: name, locale: "en_US", title, description, url, images:[image],
    },
    twitter: { card: "summary_large_image", title, description, images:[{url:image.url,alt:image.alt}] },
  };
}

