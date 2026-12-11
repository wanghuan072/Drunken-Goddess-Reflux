"use client";

import { useState } from "react";
import { femmeLimit } from "@/lib/game-engine/story-limits";
import s from "@/style/page/tools.module.css";

export default function FemmePreset({ apply }: {apply:(limit:number)=>void}) {
  const [level,setLevel]=useState(1);
  const [round,setRound]=useState(1);
  const [strong,setStrong]=useState(false);
  const limit=femmeLimit(level,round,strong);
  return <fieldset>
    <legend>Femme story preset</legend>
    <div className={s.fields}>
      <label>Story level<select value={level} onChange={event=>setLevel(Number(event.target.value))}>{[1,2,3,4].map(value=><option key={value}>{value}</option>)}</select></label>
      <label>Match in level<select value={round} onChange={event=>setRound(Number(event.target.value))}>{[1,2,3].map(value=><option key={value}>{value}</option>)}</select></label>
      <label>Difficulty<select value={strong?"strong":"straight"} onChange={event=>setStrong(event.target.value==="strong")}><option value="straight">Straight</option><option value="strong">Strong</option></select></label>
    </div>
    <p>Femme’s limit <strong>{limit}</strong>. Overkill target <strong>{limit===undefined?"—":limit+10}</strong>.</p>
    <div className={s.actions}><button type="button" onClick={()=>{if(limit!==undefined) apply(limit);}}>Apply Femme limit</button><a href="/wiki/progression#femme-limits">View all story-round limits</a></div>
  </fieldset>;
}
