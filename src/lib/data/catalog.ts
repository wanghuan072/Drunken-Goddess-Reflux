import { canonicalContentHref, wikiHref } from "@/lib/content-links";
import wiki from "@/data/wiki/catalog.json";
import endingRecords from "@/data/endings/endings.json";
import guideRecords from "@/data/guides/guides.json";

export const wikiCategories = {
  cards: "Look up 10 playable Drunken Deception cards and two status effects. Check their intoxication requirements, levels and unlocks.",
  drinks: "Compare the ABV of all 12 drinks and follow House Specials to their souls and cards.",
  souls: "Find the soul that adds a drink, upgrades a card, or helps you reach your next story branch.",
  deceptions: "See which Deception rules Femme can propose by stage, how they change your glasses and cards, and which triggers are still unconfirmed.",
  achievements: "Mark all 35 Steam achievements as you earn them. Reveal hidden names and unlock conditions when you’re ready for spoilers.",
  items: "Find the story keys and the Goddess Fragment.",
  progression: "Look up 20 player levels, story and postgame intoxication limits, keys and coin costs.",
  coins: "Find out where coins come from and what you can spend them on in Pandemonium.",
  showdowns: "Learn how to open 99 Showdowns in Hell and reach its ending.",
};

export type WikiCategory = keyof typeof wikiCategories;
export const wikiCategoryTitles = {
  drinks: "Drinks & ABV",
  souls: "Souls, Unlocks & Upgrades",
  deceptions: "Femme’s Deception Rules",
  achievements: "Steam Achievement Checklist",
  progression: "Levels, Keys & 99 Showdowns",
};
export const wikiKeys = Object.keys(wikiCategoryTitles) as (keyof typeof wikiCategoryTitles)[];
export const endings = endingRecords;
export const guides = guideRecords;
export type WikiEntry = {slug:string;name:string;type:string;description:string;verificationStatus:string;abv?:number;required?:number;cost?:number;costStatus?:string;condition?:string;related?:string[]};
export const catalog: Record<WikiCategory,WikiEntry[]> = wiki;

export const displayName = (slug: string) => slug[0].toUpperCase() + slug.slice(1);

export const trackableCategories = ["achievements", "cards", "drinks", "souls", "deceptions", "items"] as const;
export const collections = [
  ...endings.map((record) => ({...record, category: "endings", href: "/endings#" + record.slug, hidden: true})),
  ...trackableCategories.flatMap((category) => catalog[category].map((record) => ({
    ...record, category, related:record.related?.map(canonicalContentHref),
    href: wikiHref(category,record.slug),
    hidden: category === "achievements" && record.type === "Hidden",
  }))),
];
