import wiki from "./src/data/wiki/catalog.json";
import { redirects } from "./src/config/redirects";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const mergedWikiPages = ["drinks","souls","deceptions","items","progression","coins","showdowns"] as const;
    return [...redirects,...wiki.cards.map(({slug})=>({source:"/wiki/cards/"+slug,destination:"/cards/"+slug,permanent:true})),...mergedWikiPages.flatMap(category=>wiki[category].map(entry=>({
      source: "/wiki/"+category+"/"+entry.slug,
      destination: "/wiki/"+(["items","coins","showdowns"].includes(category)?"progression":category)+"#"+entry.slug,
      permanent: true,
    })))];
  },
  experimental: { agentFeedback: true },
  cacheComponents: true,
  partialPrefetching: true,
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }] },
};

export default nextConfig;
