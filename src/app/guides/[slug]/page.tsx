import { notFound } from "next/navigation";
import { guides } from "@/lib/data/catalog";
import { GuidePage } from "@/page/catalog/CatalogPages";
import { pageMetadata } from "@/seo/metadata";

type Props = {params:Promise<{slug:string}>};
export function generateStaticParams() {return guides.map(({slug})=>({slug}));}
async function resolve(params:Props["params"]) {
  const {slug}=await params;
  return guides.find(entry=>entry.slug===slug) ?? notFound();
}
export async function generateMetadata({params}:Props) {
  const entry=await resolve(params);
  return pageMetadata("/guides/"+entry.slug, entry.name + ' – Drunken Goddess Reflux', entry.description,"article");
}
export default async function Page({params}:Props) {
  return <GuidePage guide={await resolve(params)}/>;
}
