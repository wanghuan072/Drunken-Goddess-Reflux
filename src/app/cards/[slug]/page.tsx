import { notFound } from "next/navigation";
import { catalog } from "@/lib/data/catalog";
import { CardPage } from "@/page/catalog/CatalogPages";
import { pageMetadata } from "@/seo/metadata";

type Props = {params:Promise<{slug:string}>};

export function generateStaticParams() {
  return catalog.cards.map(({slug})=>({slug}));
}

async function resolve(params:Props["params"]) {
  const {slug}=await params;
  return catalog.cards.find(card=>card.slug===slug) ?? notFound();
}

export async function generateMetadata({params}:Props) {
  const card=await resolve(params);
  const topic = card.type === "Status" ? " Status Effect" : card.slug === "pukey-kiss" ? " Card Effect & Unlock" : " Card";
  return pageMetadata("/cards/"+card.slug,card.name+topic+" | Drunken Goddess Reflux",card.description);
}

export default async function Page({params}:Props) {
  return <CardPage entry={await resolve(params)}/>;
}
