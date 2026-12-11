import { redirects } from "@/config/redirects";

const exactDestinations = new Map(redirects.filter(rule=>!rule.source.includes(":")).map(rule=>[rule.source,rule.destination]));

export function wikiHref(category: string, slug: string) {
  if (category === "cards") return "/cards/" + slug;
  if (category === "achievements") return "/wiki/achievements";
  if (["items","coins","showdowns"].includes(category)) return "/wiki/progression#" + slug;
  return "/wiki/" + category + "#" + slug;
}
export function canonicalContentHref(href: string) {
  const moved=exactDestinations.get(href);
  if (moved) return moved;
  const wikiEntry=href.match(/^\/wiki\/([^/#]+)\/([^/#]+)$/);
  if (wikiEntry) return wikiHref(wikiEntry[1],wikiEntry[2]);
  return href;
}
