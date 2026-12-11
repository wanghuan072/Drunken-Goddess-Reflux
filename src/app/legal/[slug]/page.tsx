import { notFound } from "next/navigation";
import { legal } from "@/config/site";
import { LegalPage, policies } from "@/page/info/LegalPages";
import { pageMetadata } from "@/seo/metadata";

type Props = {params: Promise<{slug: string}>};

export function generateStaticParams() {
  return legal.map(([,path])=>({slug:path.slice("/legal/".length)}));
}

async function findPolicy(params: Props["params"]) {
  const {slug} = await params;
  return legal.find(([,path])=>path===`/legal/${slug}`) ?? notFound();
}

export async function generateMetadata({params}: Props) {
  const [title,path] = await findPolicy(params);
  return pageMetadata(path, `${title} | Drunken Goddess Reflux Fan Site`, policies[path].description);
}

export default async function Page({params}: Props) {
  const [title,path] = await findPolicy(params);
  return <LegalPage title={title} path={path}/>;
}
