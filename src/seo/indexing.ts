import revisions from "./page-revisions.json";

const pageRevisions: Record<string, {hash: string; date?: string}> = revisions;

// The local build records every concrete prerendered page in this ledger.
export const sitemapPaths = Object.keys(pageRevisions);

export function modifiedDate(path: string) {
  return pageRevisions[path]?.date;
}
