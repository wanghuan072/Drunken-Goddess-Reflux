import { showdownLimits } from "./story-limits.ts";

const fullSkips = [
  {rounds:10,cost:800},
  {rounds:5,cost:400},
] as const;

export function showdownLimit(round: number) {
  return Number.isInteger(round)?showdownLimits[round-1]:undefined;
}

export function showdownOptions(round: number, coins: number) {
  if (showdownLimit(round)===undefined||!Number.isSafeInteger(coins)||coins<0) return null;
  return [{rounds:0,cost:0},...fullSkips].map(({rounds,cost})=>({
    rounds,cost,
    available:round+rounds<=99&&coins>=cost,
    missing:Math.max(0,cost-coins),
    landsPastFinal:round+rounds>99,
    winsLeft:99-(round+rounds)+1,
  }));
}
