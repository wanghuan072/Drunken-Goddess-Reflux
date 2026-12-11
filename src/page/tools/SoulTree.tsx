"use client";

import { canonicalContentHref } from "@/lib/content-links";
import { progressId, useProgress } from "@/lib/storage/progress";
import s from "@/style/page/tools.module.css";

export default function SoulTree({ souls }: {souls:{slug:string;name:string;description:string;type:string;cost?:number;related?:string[]}[]}) {
  const {done,toggle}=useProgress();
  const groups=[...new Set(souls.map(soul=>soul.type))];
  return <div className={s.stack}>
    <p>Follow the seven Sin Soul paths from a first unlock to the associated drink and card. The catalogue above includes later upgrades and other souls.</p>
    <div className={s.nodes}>{groups.map(group=><section key={group}><h3>{group}</h3><div className={s.nodes}>{souls.filter(soul=>soul.type===group).map(soul=>{
      const id=progressId("souls",soul.slug);

      return <details key={soul.slug}><summary>{soul.name}{done.has(id)?" · Collected":""}</summary><div>
        <p>{soul.description}</p>
        {soul.cost!==undefined&&<small>{soul.cost} coins</small>}{soul.related?.length&&<ol>{soul.related.map(href=><li key={href}><a href={canonicalContentHref(href)}>{href.split("/").at(-1)?.split("-").map(word=>word[0].toUpperCase()+word.slice(1)).join(" ")}</a></li>)}</ol>}
        <label><input type="checkbox" checked={done.has(id)} onChange={()=>toggle(id)}/> Mark soul collected</label>
        <a href={"/wiki/souls#"+soul.slug}>Read wiki entry →</a>
      </div></details>;
    })}</div></section>)}</div>
  </div>;
}
