"use client";

import { useState } from "react";
import GameplayShot from "@/components/content/GameplayShot";
import type { Shot } from "@/config/gameplay-media";
import s from "@/style/page/tools.module.css";

const frames = [
  {shot:"femme-table",name:"Wide-eyed at the table",category:"Expressions"},
  {shot:"femme-leaning",name:"Leaning over the counter",category:"Expressions"},
  {shot:"triple-rule",name:"Reacting to Triple",category:"Showdown"},
  {shot:"check-card",name:"Watching the hidden glasses",category:"Showdown"},
] satisfies {shot:Shot;name:string;category:string}[];

export default function ExpressionGallery() {
  const [category,setCategory]=useState("");
  const [query,setQuery]=useState("");
  const shown=frames.filter(frame=>(!category||frame.category===category)&&frame.name.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className={s.stack}>
    <div className={s.fields}>
      <label>Search frames<input type="search" value={query} onChange={event=>setQuery(event.target.value)}/></label>
      <label>Category<select value={category} onChange={event=>setCategory(event.target.value)}><option value="">All scenes</option><option>Expressions</option><option>Showdown</option></select></label>
    </div>
    <div className={s.gallery}>{shown.map(frame=><article className={s.galleryCard} key={frame.shot}><h3>{frame.name}</h3><GameplayShot shot={frame.shot}/></article>)}</div>
    {!shown.length&&<p role="status">No matching frames.</p>}
  </div>;
}
