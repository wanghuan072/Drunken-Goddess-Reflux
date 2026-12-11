import assert from "node:assert/strict";
import {readdirSync, readFileSync, existsSync} from "node:fs";
import {join} from "node:path";

const release=process.argv.includes("--release");
const configuredOrigin="https://drunkengoddessreflux.com";
if (release) {
  assert.ok(process.env.VERCEL_ENV==="production"||process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,"")===configuredOrigin,"Enable production indexing before building for release.");
}

const root = ".next/server/app";
const pages = readdirSync(root, {recursive:true, withFileTypes:true})
  .filter(file=>file.isFile() && file.name.endsWith(".html"))
  .map(file=>join(file.parentPath,file.name).slice(root.length+1).replaceAll("\\","/"))
  .filter(file=>!file.startsWith("_") && !file.includes("["));
const routes = new Map(pages.map(file=>[file==="index.html"?"/":"/"+file.slice(0,-5),file]));
const titles = new Set();
const indexableCanonicals = new Set();
let links = 0;
for (const [route,file] of routes) {
  const html = readFileSync(join(root,file),"utf8");
  // Metadata and visible content can be separated by inline framework scripts.
  const rendered = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g,"");
  assert.equal((rendered.match(/<h1[ >]/g)??[]).length,1,route+" H1");
  const title = rendered.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title),route+" unique title");
  titles.add(title);
  assert.match(rendered,/<meta name="description" content="[^"]+"/,route+" description");
  assert.match(rendered,/<meta property="og:title" content="[^"]+"/,route+" OG title");
  const canonical=rendered.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const canonicalUrl=new URL(canonical).href;
  assert.equal(canonicalUrl,new URL(route,configuredOrigin).href,route+" uses the production canonical");
  const shareUrl=rendered.match(/<meta property="og:url" content="([^"]+)"/)?.[1];
  assert.equal(new URL(shareUrl).href,canonicalUrl,route+" OG canonical");
  for (const attribute of ['property="og:image"','name="twitter:image"']) {
    assert.ok(rendered.includes(`${attribute} content="${configuredOrigin}/images/og-image.png"`),route+" share image");
  }
  if (!/<meta name="robots" content="noindex/.test(rendered)) indexableCanonicals.add(canonicalUrl);
  for (const [,schema] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    assert.equal(JSON.parse(schema)["@context"],"https://schema.org",route+" valid JSON-LD");
  }
  for (const [,asset] of rendered.matchAll(/(?:src|href)="(\/images\/(?:gameplay|wiki|character)\/[^"]+)"/g)) assert.ok(existsSync(join("public",asset)),route+" asset "+asset);
  for (const [,href] of rendered.matchAll(/<a\b[^>]*?href="(\/(?!\/)[^"]*)"/g)) {
    const {pathname:target,hash}=new URL(href,"https://audit.invalid");
    const fragment=decodeURIComponent(hash.slice(1));
    const asset=target.startsWith("/images/") && existsSync(join("public",target));
    assert.ok(routes.has(target)||asset,route+" links to "+target);
    if (fragment) {
      const targetPage=readFileSync(join(root,routes.get(target)),"utf8");
      assert.ok(targetPage.includes('id="'+fragment+'"'),route+" links to missing anchor "+href);
    }
    links++;
  }
}
const sitemap=readFileSync(join(root,"sitemap.xml.body"),"utf8");
const sitemapUrls=[...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([,url])=>url);
const sitemapCanonicals=new Set(sitemapUrls.map(url=>new URL(url).href));
assert.equal(sitemapCanonicals.size,sitemapUrls.length,"Sitemap contains no duplicate URLs");
assert.deepEqual(sitemapCanonicals,new Set([...routes.keys()].map(route=>new URL(route,configuredOrigin).href)),"Sitemap lists every canonical production page");
const robots=readFileSync(join(root,"robots.txt.body"),"utf8");
if (release) {
  assert.deepEqual(sitemapCanonicals,indexableCanonicals,"Release sitemap matches indexable canonical documents");
  assert.ok(robots.includes("Sitemap: "+configuredOrigin+"/sitemap.xml"),"Robots links to the release sitemap");
  assert.ok(readFileSync(join(root,"media/song.html"),"utf8").includes("<iframe"),"Song watch page exposes the player in HTML");
} else if (indexableCanonicals.size===0) {
  assert.doesNotMatch(robots,/^Sitemap:/im,"Non-indexable builds do not advertise the production sitemap");
}
const revisions=JSON.parse(readFileSync("src/seo/page-revisions.json","utf8"));
for (const [,block] of sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
  const path=new URL(block.match(/<loc>([^<]+)<\/loc>/)[1]).pathname;
  assert.ok(revisions[path],path+" revision record");
  const lastmod=block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
  assert.equal(lastmod?.slice(0,10),revisions[path].date,path+" sitemap lastmod");
}
for (const asset of ["logo.png","favicon.ico","apple-touch-icon.png","images/og-image.png","images/pandemonium.webp"]) {
  assert.ok(existsSync(join("public",asset)),asset);
}
const share=readFileSync("public/images/og-image.png");
assert.equal(share.readUInt32BE(16),1200,"Share image width");
assert.equal(share.readUInt32BE(20),630,"Share image height");
const redirects=JSON.parse(readFileSync(".next/routes-manifest.json","utf8")).redirects.filter(rule=>!rule.internal);
for (const {source,destination,statusCode} of redirects) {
  assert.equal(statusCode,308,source+" permanent redirect");
  assert.ok(!routes.has(source),source+" should no longer have a standalone page");
  const [target,fragment]=destination.split("#");
  assert.ok(routes.has(target),source+" redirects to a retained page");
  if (fragment) assert.ok(readFileSync(join(root,routes.get(target)),"utf8").includes('id="'+fragment+'"'),source+" redirects to a retained section");
}
console.log("Audited "+routes.size+" prerendered HTML pages, "+links+" internal links and "+redirects.length+" permanent redirects.");
