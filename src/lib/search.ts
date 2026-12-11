import { wikiHref } from "@/lib/content-links";
import { legal } from "@/config/site";
import { catalog, displayName, endings, guides, wikiCategories, wikiKeys } from "@/lib/data/catalog";

export const searchIndex = [
  {href:"/femme-soule",title:"Femme Soule",description:"Femme Soul spelling, ファム・スール, character design by odyk, voice actor Nanahira, lore and expressions."},
  {href:"/game-info",title:"Game Info",description:"Release date, Steam download, demo, system requirements, English and other languages."},
  {href:"/endings",title:"All 11 Endings",description:"Bad Ends, True End, True End? and Happy Ends."},
  {href:"/wiki",title:"Wiki",description:"Drinks, soul upgrades, Deceptions, achievements and story keys."},
  {href:"/cards",title:"Cards",description:wikiCategories.cards},
  {href:"/guides",title:"Guides & Walkthroughs",description:"Tactics and step-by-step guides for Pandemonium."},
  {href:"/media",title:"Music & Media",description:"Official song, trailers, GIFs and meme maker."},
  {href:"/game-info/price",title:"Price, DLC & Special",description:"Steam base price, soundtrack, Digital Artworks and the Special Darling Edition bundle."},
  {href:"/game-info/gameplay",title:"Gameplay & Rules",description:"Learn the turn order, intoxication limits, Overkill, Deceptions and bar exploration."},
  {href:"/game-info/gameplay#bunny-locations",title:"Black bunny locations",description:"Where to look after a win, a restroom visit or an Overkill."},
  {href:"/game-info#platforms",title:"Supported Platforms",description:"Windows PC, PlayStation PS5, Xbox, Nintendo Switch and mobile announcements."},
  {href:"/game-info#troubleshooting",title:"Game won’t launch",description:"Windows 11 Smart App Control, 0x11C7, freeze and bug reports."},
  {href:"/wiki/progression#femme-limits",title:"Femme’s story-round limits",description:"Boss intoxication thresholds for Straight and Strong."},
  {href:"/game-info#updates",title:"Updates",description:"Launch news and Alliance Arts notices."},
  {href:"/media/song",title:"DEMON’S SHOT",description:"Aiobahn +81 and DEMONDICE official music video."},
  {href:"/media#animations",title:"Femme Soule GIFs",description:"Find the GIFs in the Digital Artworks DLC."},
  {href:"/media#trailers",title:"Official Trailers",description:"Publisher launch and announcement videos."},
  {href:"/media/memes",title:"Meme Maker",description:"Caption a template or local image and export PNG."},
  ...legal.map(([title,href])=>({title,href,description:"Fan hub information"})),
  ...wikiKeys.map(category=>({href:"/wiki/"+category,title:displayName(category),description:wikiCategories[category]})),
  {href:"/wiki/progression#player-levels",title:"Player LEVEL bonuses",description:"Compare all 20 levels, Straight and Strong XP, starting cards, hand limits, lives and soul choices."},
  ...endings.map(ending=>({href:"/endings#"+ending.slug,title:ending.name,description:ending.type+" · Ending guide (spoilers)"})),
  ...guides.map(guide=>({href:"/guides/"+guide.slug,title:guide.name,description:guide.description})),
  ...[...wikiKeys.filter(key=>key!=="achievements"),"cards","items","coins","showdowns"].map(key=>key as keyof typeof catalog).flatMap(key=>catalog[key].map(entry=>({href:wikiHref(key,entry.slug),title:entry.name,description:entry.description}))),
];
