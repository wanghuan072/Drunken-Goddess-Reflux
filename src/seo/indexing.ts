import { legal, nav } from "@/config/site";
import { catalog, guides, wikiKeys } from "@/lib/data/catalog";
import revisions from "./page-revisions.json";

const pageRevisions: Record<string, {hash: string; date?: string}> = revisions;

export const canonicalPaths = [
  ...nav.flatMap(({href,children})=>[href,...(children??[]).map(([,path])=>path).filter(path=>!path.includes("#"))]),
  ...legal.map(([,path])=>path),
  ...catalog.cards.map(({slug})=>`/cards/${slug}`),
  ...guides.map(({slug})=>`/guides/${slug}`),
  ...wikiKeys.map(category=>`/wiki/${category}`),
  "/media", "/media/song", "/media/memes",
];

export function modifiedDate(path: string) {
  return pageRevisions[path]?.date;
}
