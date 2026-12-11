"use client";

import { useState, useSyncExternalStore } from "react";
import { tactics } from "@/lib/data/strategy";
import { compareCardPlay, pukeyKissLevels, pukeyKissRequirement, type PukeyKissLevel } from "@/lib/game-engine/card-practice";
import FemmePreset from "@/page/tools/FemmePreset";
import { validRound, type Round } from "@/lib/game-engine/roulette";
import s from "@/style/page/tools.module.css";

const scenarios = tactics.filter(item=>item.mode);
const thresholds: Record<string,number> = {check:2,"double-fist":2,bell:10,"blessing-double":10,"cool-off":2};
const fields = [["player","Player intoxication"],["playerLimit","Player limit"],["femme","Femme intoxication"],["femmeLimit","Femme limit"]] as const;
const defaultPick: Record<string,number> = {check:0,"double-fist":2,bell:0,"blessing-double":2,"cool-off":2,"pukey-kiss":2};
const femmeWaterExample: Round = {player:37,playerLimit:39,femme:29,femmeLimit:78,glasses:[-3,99,-3],double:false};
const readScenario = () => new URLSearchParams(window.location.search).get("scenario") ?? "";
const emptyScenario = () => "";
function watchLocation(onChange:()=>void) {
  window.addEventListener("popstate",onChange);
  return ()=>window.removeEventListener("popstate",onChange);
}

export default function CardPractice() {
  const requested=useSyncExternalStore(watchLocation,readScenario,emptyScenario);
  const [selected,setSelected] = useState("");
  const [chosenGlass,setPick] = useState<number|null>(null);
  const [kissLevel,setKissLevel] = useState<PukeyKissLevel>(1);
  const [custom,setCustom] = useState<Partial<Round>>({});
  const scenario=scenarios.find(item=>item.id===(selected||requested))??scenarios[0];
  const pick=chosenGlass??defaultPick[scenario.mode];
  const [player,playerLimit,femme,femmeLimit]=scenario.meters;
  const round: Round = {player,playerLimit,femme,femmeLimit,glasses:[scenario.glasses[0],scenario.glasses[1],scenario.glasses[2]],double:false,...custom};
  const isKiss=scenario.mode==="pukey-kiss";
  const minimum=isKiss?pukeyKissRequirement(round.playerLimit,kissLevel):thresholds[scenario.mode];
  const ready=validRound(round)&&round.player>=minimum&&(scenario.mode!=="cool-off"||round.playerLimit>3);
  const rows=ready?compareCardPlay(round,scenario.mode,pick):[];
  const target=scenario.mode==="double-fist"||scenario.mode==="blessing-double";
  return <div className={s.stack}>
    <div className={s.fields}>
      <label>Practice scenario<select value={scenario.id} onChange={event=>{
        const next=scenarios.find(item=>item.id===event.target.value);
        if(next){setSelected(next.id);setPick(defaultPick[next.mode]);setKissLevel(1);setCustom({});}
      }}>{scenarios.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      {isKiss&&<label>Pukey Kiss effect level<select value={kissLevel} onChange={event=>setKissLevel(Number(event.target.value) as PukeyKissLevel)}>{pukeyKissLevels.map(level=><option key={level} value={level}>{level===4?"MAX":"Lv. "+level}</option>)}</select></label>}
      <label>{target?"Glass to leave for Femme":"Your glass selection"}<select value={pick} onChange={event=>setPick(Number(event.target.value))}>{round.glasses.map((value,i)=><option key={i} value={i}>Glass {i+1} · {value} ABV</option>)}</select></label>
    </div>
    <details><summary>Edit meters and glasses</summary>
      <FemmePreset apply={femmeLimit=>setCustom(previous=>({...previous,femmeLimit}))}/>
      <div className={s.fields}>
        {fields.map(([key,label])=><label key={key}>{label}<input type="number" value={Number.isNaN(round[key])?"":round[key]} onChange={event=>setCustom({...custom,[key]:event.target.valueAsNumber})}/></label>)}
        {round.glasses.map((value,i)=><label key={i}>Glass {i+1} ABV<input type="number" value={Number.isNaN(value)?"":value} onChange={event=>{
          const glasses:Round["glasses"]=[...round.glasses];glasses[i]=event.target.valueAsNumber;setCustom({...custom,glasses});
        }}/></label>)}
      </div>
      <div className={s.actions}><button type="button" onClick={()=>{setCustom({});setPick(defaultPick[scenario.mode]);setKissLevel(1);}}>Reset example values</button></div>
    </details>
    <p><strong>You {round.player}/{round.playerLimit} · Femme {round.femme}/{round.femmeLimit}</strong></p>
    <p>{scenario.steps}</p>
    {!ready?<p role="status">Use valid meters and glass ABVs. This scenario requires at least {Number.isFinite(minimum)?minimum:"the active card’s required"} player intoxication.</p>:<div className={s.tableBox}><table><caption>Outcomes with these known glass positions</caption><thead><tr><th>Play</th><th>You</th><th>Femme</th><th>Result</th></tr></thead><tbody>
      {rows.map(row=><tr key={row.label}><td>{row.label}</td><td>{row.player??"—"}</td><td>{row.femme??"—"}</td><td>{row.outcome==="unverified"?"Water interaction unverified":row.outcome[0].toUpperCase()+row.outcome.slice(1)}</td></tr>)}
    </tbody></table></div>}
    {!Object.keys(custom).length&&<p className={s.note}>{scenario.lesson}</p>}
    {ready&&scenario.mode==="cool-off"&&round.player<9&&<p className={s.note}>Cool Off leaves less than 1 intoxication, below Check’s base requirement.</p>}
    {isKiss&&<>
      <p className={s.note}>If the duel continues, your next hand {kissLevel===1?"is empty":("contains only "+(kissLevel-1)+" Check"+(kissLevel>2?"s":""))}. The lab leaves the result blank if you pick Water, or if Femme’s Water could drop her below zero before the transfer. Those cases are still unconfirmed.</p>
      <p className={s.note}>In the recorded turn, the player picks 99 and stays at 37. Femme picks Water and goes from 29 to 125, a net gain of 96.</p>
      <div className={s.actions}><button type="button" onClick={()=>{setCustom(femmeWaterExample);setPick(1);setKissLevel(2);}}>Load the recorded Femme Water turn</button></div>
    </>}
    <small>Practice uses known glass positions and the displayed card effects. Bell success and failure are shown separately. Random choices, upgrades and other rule changes depend on your match.</small>
  </div>;
}
