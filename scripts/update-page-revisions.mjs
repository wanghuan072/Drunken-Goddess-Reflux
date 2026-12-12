import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = ".next/server/app";
const ledger = "src/seo/page-revisions.json";
const today = new Date().toISOString().slice(0, 10);
const seed = process.argv.includes("--seed");
const rebuild = process.argv.includes("--rebuild");
const check = process.argv.includes("--check");
// Vercel injects deployment-specific markup and starts from a fresh checkout.
// Use the revision ledger generated and committed with the content.
if (rebuild && !check && process.env.VERCEL === "1") {
  console.log("Using the committed sitemap revision ledger on Vercel.");
  process.exit(0);
}

const previous = JSON.parse(readFileSync(ledger, "utf8"));
const assetHashes = new Map();

function assetHash(url) {
  if (!url.startsWith("/images/")) return "";
  const file = join("public", decodeURIComponent(url.split("?")[0]));
  if (!assetHashes.has(file)) {
    assetHashes.set(file, existsSync(file) ? createHash("sha256").update(readFileSync(file)).digest("hex") : "");
  }
  return assetHashes.get(file);
}

function fingerprint(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  if (!main) throw new Error("Cannot find the prerendered main content");
  const body = main.replace(/<(script|style|svg)\b[^>]*>[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const copy = body.replace(/<\/?(?:span|strong|em|b|i|small)\b[^>]*>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const linksAndMedia = [...body.matchAll(/\b(?:href|src|alt)="([^"]*)"/g)].map(([,value])=>[value,assetHash(value)]);
  const metadata = [...html.matchAll(/<title>([^<]+)<\/title>|<meta name="description" content="([^"]+)"/g)].map(([,title,description])=>title??description);
  const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(([,json])=>JSON.stringify(JSON.parse(json), (key,value)=>key==="dateModified"?undefined:value));
  return createHash("sha256").update(JSON.stringify({copy,linksAndMedia,metadata,schema})).digest("hex");
}

const paths = readdirSync(root, {recursive:true,withFileTypes:true})
  .filter(file=>file.isFile()&&file.name.endsWith(".html"))
  .map(file=>join(file.parentPath,file.name).slice(root.length+1).replaceAll("\\","/"))
  .filter(file=>!file.startsWith("_")&&!file.includes("["))
  .sort();

const next = {};
const changed = [];
for (const file of paths) {
  const path = file === "index.html" ? "/" : "/"+file.slice(0,-5);
  const hash = fingerprint(readFileSync(join(root,file), "utf8"));
  if (previous[path]?.hash === hash) {
    next[path] = previous[path];
  } else {
    next[path] = seed ? {hash} : {hash,date:today};
    changed.push(path);
  }
}

const removed = Object.keys(previous).filter(path=>!(path in next));
if (check && (changed.length || removed.length)) {
  console.error("Page revision ledger needs an update:", [...changed, ...removed].join(", "));
  console.error("Run npm run seo:update locally and commit the updated ledger with the page changes.");
  process.exitCode = 1;
} else if (changed.length || removed.length) {
  if (seed && Object.keys(previous).length) throw new Error("Seeding requires an empty revision ledger");
  writeFileSync(ledger+".tmp", JSON.stringify(next,null,2)+"\n");
  renameSync(ledger+".tmp", ledger);
  console.log(`${seed?"Recorded":"Updated"} ${changed.length} page revisions, removed ${removed.length}.`);
  if (rebuild) {
    const nextBuild = fileURLToPath(new URL("../node_modules/next/dist/bin/next", import.meta.url));
    execFileSync(process.execPath, [nextBuild, "build"], { stdio: "inherit" });
  }
} else {
  console.log("Page content is unchanged. No dates were refreshed.");
}
