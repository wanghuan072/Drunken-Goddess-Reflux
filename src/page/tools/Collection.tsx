"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, BookOpen, Check, Eye, Heart, KeyRound, LockKeyhole, Search, Skull, Trophy } from "lucide-react";
import Image from "next/image";
import { progressId, useProgress } from "@/lib/storage/progress";
import s from "@/style/page/tools.module.css";
import strategy from "@/style/strategy.module.css";

type Entry = {slug:string;category:string;name:string;description:string;type:string;href:string;hidden:boolean;verificationStatus:string;abv?:number;required?:number;cost?:number;costStatus?:string;condition?:string;related?:string[];artwork?:{src:string;size:number;alt:string};acquisition?:{name:string;href:string};requirements?:readonly (number|string)[];workedTurn?:{requirement:string;use:string;failure:string}};
const labels: Record<string,string> = {endings:"Endings",achievements:"Achievements",cards:"Cards",drinks:"Drinks",souls:"Souls",deceptions:"Deceptions",items:"Key Items",guides:"Guides",progression:"Progression",coins:"Coins",showdowns:"Showdowns"};
const displayLabel = (entry:Entry,spoiler:boolean) => !spoiler&&entry.hidden ? (entry.category==="endings"?"Hidden ending":"Hidden achievement") : entry.name;
const endingGroups = [["bad","Bad Endings",Skull],["true","True / True? Endings",KeyRound],["happy","Happy Endings",Heart]] as const;
function endingGroup(type:string) {return type==="Bad End"?"bad":type==="Happy End"?"happy":"true";}

export default function Collection({ entries, mode = "wiki" }: {entries: Entry[];mode?: "tracker" | "endings" | "wiki" | "guides" | "cards"}) {
  const {done,toggle,replace} = useProgress();
  const [query,setQuery] = useState("");
  const [filter,setFilter] = useState("");
  const [sort,setSort] = useState("");
  const [spoilers,setSpoilers] = useState(false);
  const [state,setState] = useState("");
  const [status,setStatus] = useState("");
  const [reset,setReset] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const categories = [...new Set(entries.map(entry=>mode==="tracker"?entry.category:entry.type))];
  const tracked = mode!=="guides" && entries.some(entry=>["endings","achievements","items","cards","drinks","souls","deceptions"].includes(entry.category));
  const isEndings = mode === "endings";
  const isDone = (entry:Entry) => done.has(progressId(entry.category,entry.slug));
  const count = entries.filter(isDone).length;
  const search = query.toLowerCase().trim();
  const selected = entries.filter(entry=>(!filter || (mode==="tracker"?entry.category:entry.type)===filter) &&
    (!state || (state==="complete")===isDone(entry)) &&
    (displayLabel(entry,spoilers)+" "+(!spoilers&&entry.hidden?"":entry.description)).toLowerCase().includes(search));
  if (sort==="abv" || sort==="required") selected.sort((a,b)=>(a[sort]??Infinity)-(b[sort]??Infinity));
  if (sort==="az") selected.sort((a,b)=>displayLabel(a,spoilers).localeCompare(displayLabel(b,spoilers)));
  const recordLayout = mode==="cards" ? s.cardRecords : mode==="wiki" ? s.wikiRecords : "";
  const rows = (visible:Entry[]) => <ul className={`${s.records} ${recordLayout}`}>{visible.map(entry=>{
    const concealed = entry.hidden&&!spoilers;
    const completed = isDone(entry);
    const artwork = concealed ? undefined : entry.artwork;
    const name = displayLabel(entry,spoilers)+(concealed?" · "+(entry.category==="endings"?entries.indexOf(entry)+1:entry.slug.split("-").at(-1)):"");
    return <li key={entry.href+entry.slug} id={mode==="wiki"||mode==="cards"?entry.slug:undefined} data-complete={completed}>
      {mode==="cards"&&<a className={s.cardThumbnail} href={entry.href} aria-label={`View ${entry.name} card details`}>
        <Image src={`/images/cards/thumbs/${entry.slug}.webp`} width={226} height={400} alt={`${entry.name} Lv. 1 card artwork`} unoptimized/>
      </a>}
      {artwork&&entry.category==="drinks"&&<a href={artwork.src} className={s.drinkArt}>
        <Image src={artwork.src} width={artwork.size} height={artwork.size} alt={artwork.alt} unoptimized/>
      </a>}
      <div className={s.recordContent}>
        {artwork&&entry.category!=="drinks" ? <div className={s.iconHeading}>
          <Image src={artwork.src} width={artwork.size} height={artwork.size} alt={artwork.alt} unoptimized/>
          <div><span className={s.tag}>{entry.type}</span><h3>{name}</h3></div>
        </div> : isEndings ? <div className={s.endingTitle}>
          <h4>{name}</h4>
          {concealed&&<LockKeyhole size={14} aria-hidden="true"/>}
          {endingGroup(entry.type)==="true"&&<span className={s.tag}>{entry.type}</span>}
        </div> : <>
          <div className={s.recordTop}><span className={s.tag}>{entry.type}</span>{concealed&&<LockKeyhole size={14} aria-hidden="true"/>}</div>
          <h3>{mode==="cards"?<a href={entry.href}>{name}</a>:name}</h3>
        </>}
        {!concealed && <><p>{entry.description}</p>{entry.abv!==undefined&&<small>Base ABV {entry.abv}</small>}{entry.required!==undefined&&<small>Base requirement {entry.required}</small>}{entry.cost!==undefined&&<small>{entry.cost} coins{entry.costStatus==="reported"?" · reported":""}</small>}{entry.condition&&<small>{entry.condition}</small>}</>}
        {entry.acquisition&&<small>Draw after drinking <a href={entry.acquisition.href}>{entry.acquisition.name}</a></small>}
      </div>
      {entry.workedTurn&&<details className={s.cardWorkedTurn}>
        <summary>Worked turn<span className="sr-only"> for {entry.name}</span></summary>
        <p><strong>{entry.workedTurn.requirement}</strong></p>
        <p>{entry.workedTurn.use}</p>
        <p>{entry.workedTurn.failure}</p>
      </details>}
      <div className={s.recordActions}>
        {tracked && <label className={s.check}><input type="checkbox" aria-label={name+" completed"} checked={completed} onChange={()=>toggle(progressId(entry.category,entry.slug))}/><span className={s.checkBox}><Check size={12} aria-hidden="true"/></span> Completed</label>}
        {(!concealed || entry.category==="endings") && entry.category!=="achievements" && entry.href !== "#"+entry.slug && <a href={entry.href}>{entry.category==="endings"?name+" guide":entry.category==="cards"?name+" card effects":name+" details"}<ArrowUpRight size={15} aria-hidden="true"/></a>}
        {!concealed&&entry.category==="achievements"&&entry.related?.[0]&&<a href={entry.related[0]}>{name} unlock steps <ArrowUpRight size={15} aria-hidden="true"/></a>}
      </div>
    </li>;
  })}</ul>;

  function exportProgress() {
    const blob=new Blob([JSON.stringify({version:1,progress:[...done]},null,2)],{type:"application/json"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");
    a.href=url;a.download="drunken-goddess-progress.json";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
    setStatus("Progress exported.");
  }

  async function importProgress(file:File | undefined) {
    if (!file) return;
    try {
      if (file.size>100000) throw new Error();
      const raw=JSON.parse(await file.text()) as {version?:unknown;progress?:unknown};
      const allowed=new Set(entries.map(entry=>progressId(entry.category,entry.slug)));
      if (raw?.version!==1 || !Array.isArray(raw.progress) || !raw.progress.every(id=>typeof id==="string"&&(allowed.has(id)||/^route:[a-z-]+:\d+$/.test(id)))) throw new Error();
      replace([...done,...raw.progress]);
      setStatus("Saved progress merged with this browser.");
    } catch {setStatus("Choose a valid progress JSON export.");}
    if (input.current) input.current.value="";
  }

  const groups = isEndings ? endingGroups.map(([key,label,Icon])=>({key,label,Icon,entries:entries.filter(entry=>endingGroup(entry.type)===key),visible:selected.filter(entry=>endingGroup(entry.type)===key)})) : [];

  return <div className={s.collection} data-mode={mode}>
    {tracked&&mode!=="cards"&&<div className={s.progressCard}>
      <span className={s.progressIcon}><Trophy size={23} aria-hidden="true"/></span>
      <div><p>{isEndings?"Ending progress":"Checklist progress"}</p><strong aria-live="polite">{count} <span>/ {entries.length} complete</span></strong></div>
      <progress value={count} max={entries.length} aria-label="Checklist progress"/>
    </div>}
    {mode==="tracker"&&<>
      <div className={s.results}>{categories.map(category=>{const group=entries.filter(entry=>entry.category===category);return <div key={category}><strong>{group.filter(isDone).length}/{group.length}</strong><span>{labels[category]}</span></div>;})}</div>
      <div className={s.actions}><button type="button" onClick={exportProgress}>Export JSON</button><button type="button" onClick={()=>input.current?.click()}>Import JSON</button><input type="file" accept=".json,application/json" hidden ref={input} onChange={event=>void importProgress(event.target.files?.[0])}/><button type="button" onClick={()=>setReset(!reset)}>Reset checklist</button>{reset&&<button type="button" onClick={()=>{replace([...done].filter(id=>!entries.some(entry=>progressId(entry.category,entry.slug)===id)&&!id.startsWith("route:")));setReset(false);setStatus("Checklist and route progress reset.");}}>Confirm reset</button>}</div>
      <p role="status">{status}</p>
    </>}
    {isEndings&&<nav aria-label="Ending categories" className={s.endingNav}>{groups.filter(group=>group.visible.length>0).map(({key,label,Icon,entries:groupEntries})=><a key={key} href={"#"+key} data-tone={key}><Icon size={18} aria-hidden="true"/><span>{label}</span><small>{groupEntries.filter(isDone).length}/{groupEntries.length}</small></a>)}</nav>}
    <div className={s.collectionControls}>
    <div className={s.fields}>
      <label>Search<span className={s.search}><Search size={16} aria-hidden="true"/><input type="search" value={query} onChange={event=>setQuery(event.target.value)}/></span></label>
      <label>{mode==="tracker"?"Category":"Type"}<select value={filter} onChange={event=>setFilter(event.target.value)}><option value="">All</option>{categories.map(category=><option key={category} value={category}>{labels[category]??category}</option>)}</select></label>
      <label>Order<select value={sort} onChange={event=>setSort(event.target.value)}><option value="">Default</option><option value="az">Name A–Z</option>{entries.some(entry=>entry.abv!==undefined)&&<option value="abv">Lowest ABV</option>}{entries.some(entry=>entry.required!==undefined)&&<option value="required">Lowest requirement</option>}</select></label>
      {tracked&&<label>Completion<select value={state} onChange={event=>setState(event.target.value)}><option value="">Any</option><option value="pending">Incomplete</option><option value="complete">Complete</option></select></label>}
    </div>
    {entries.some(entry=>entry.hidden)&&<label className={s.spoilers}><Eye size={17} aria-hidden="true"/> Reveal spoilers <input type="checkbox" checked={spoilers} onChange={event=>setSpoilers(event.target.checked)}/></label>}
    </div>
    {!selected.length&&<p className={s.empty} role="status"><BookOpen size={22} aria-hidden="true"/>No matching entries.</p>}
    {mode==="cards"&&selected.length>0&&<div id="card-requirements" className={`${strategy.table} ${s.cardRequirements}`} tabIndex={0} role="region" aria-label="Filtered intoxication requirements">
      <table>
        <caption>Intoxication requirements for the cards shown below</caption>
        <thead><tr><th scope="col">Card</th>{["Lv. 1","Lv. 2","Lv. 3","MAX"].map(rank=><th key={rank} scope="col">{rank}</th>)}</tr></thead>
        <tbody>{selected.map(entry=><tr key={entry.slug}>
          <th scope="row"><a href={entry.href}>{entry.name}</a></th>
          {entry.type==="Status" ? <td colSpan={4}>Status · no play requirement</td> : entry.requirements?.map((minimum,index)=><td key={index}>{minimum}</td>)}
        </tr>)}</tbody>
      </table>
    </div>}
    {isEndings?groups.map(({key,label,Icon,visible})=>visible.length>0&&<section key={key} id={key} data-tone={key} className={s.endingGroup}><h3><Icon size={22} aria-hidden="true"/>{label}</h3>{rows(visible)}</section>):rows(selected)}
  </div>;
}
