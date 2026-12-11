import { notFound } from "next/navigation";
import { wikiCategories, wikiCategoryTitles, wikiKeys } from "@/lib/data/catalog";
import { WikiCategoryPage } from "@/page/catalog/CatalogPages";
import { pageMetadata } from "@/seo/metadata";

type Props = {params:Promise<{category:string}>};
export function generateStaticParams() {return wikiKeys.map(category=>({category}));}
async function resolve(params:Props["params"]) {
  const {category}=await params;
  return wikiKeys.find(key=>key===category)??notFound();
}
export async function generateMetadata({params}:Props) {
  const category=await resolve(params);
  return pageMetadata("/wiki/"+category, `${wikiCategoryTitles[category]} | Drunken Goddess Reflux`, wikiCategories[category]);
}
export default async function Page({params}:Props) {return <WikiCategoryPage category={await resolve(params)}/>;}
