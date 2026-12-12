import type { Metadata } from "next";
import { allowIndexing, name, siteUrl, socialImage } from "@/config/site";
import { editorialMetadata } from "@/seo/editorial-metadata";

export function pageMetadata(path: string, title: string, description: string, type: "website" | "article" = "website"): Metadata {
  const url = new URL(path, siteUrl).href;
  const [pageTitle, pageDescription] = editorialMetadata[path] ?? [title, description];
  const image = {url:siteUrl+socialImage,width:1200,height:630,alt:"Drunken Goddess Reflux independent fan site, with a ruby goblet and playing cards"};
  return {
    title: pageTitle,
    description: pageDescription,
    alternates: { canonical: url },
    robots: { index: allowIndexing, follow: true },
    openGraph: {
      type, siteName: name, locale: "en_US", title: pageTitle, description: pageDescription, url, images:[image],
    },
    twitter: { card: "summary_large_image", title: pageTitle, description: pageDescription, images:[{url:image.url,alt:image.alt}] },
  };
}

