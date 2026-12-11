"use client";

import { useState } from "react";
import { showdownLimit, showdownOptions } from "@/lib/game-engine/showdowns";
import s from "@/style/page/tools.module.css";

export default function ShowdownBudget() {
  const [round,setRound]=useState(1);
  const [coins,setCoins]=useState(300);
  const options=showdownOptions(round,coins);
  const limit=showdownLimit(round);
  return <div className={s.stack}>
    <h3>99 Showdowns skip budget</h3>
    <p>Compare one skip at your current round. It counts wins still needed through round 99 and leaves future coin earnings out of the total.</p>
    <div className={s.fields}>
      <label>Current round<input type="number" min={1} max={99} step={1} value={Number.isNaN(round)?"":round} onChange={event=>setRound(event.target.valueAsNumber)}/></label>
      <label>Coins available<input type="number" min={0} step={1} value={Number.isNaN(coins)?"":coins} onChange={event=>setCoins(event.target.valueAsNumber)}/></label>
    </div>
    {limit!==undefined&&<p role="status">Round {round} · Femme’s Straight limit <strong>{limit}</strong> · Overkill target <strong>{limit+10}</strong></p>}
    {!options?<p role="status">Enter a whole round from 1 to 99 and a non-negative whole coin balance.</p>:<div className={s.tableBox}><table>
      <thead><tr><th>Option</th><th>Cost</th><th>Next round</th><th>Femme’s limit</th><th>Wins left</th><th>Status</th></tr></thead>
      <tbody>{options.map(option=><tr key={option.rounds}>
        <th scope="row">{option.rounds?"Skip "+option.rounds:"Play current round"}</th>
        <td>{option.cost}</td><td>{option.landsPastFinal?"—":round+option.rounds}</td><td>{showdownLimit(round+option.rounds)??"—"}</td><td>{option.landsPastFinal?"—":option.winsLeft}</td><td>{option.landsPastFinal?"Would pass round 99":option.available?"Within budget":option.missing+" more coins needed"}</td>
      </tr>)}</tbody>
    </table></div>}
    <small>Limits are the Straight values from the game data. Round 99 still requires a win.</small>
  </div>;
}
