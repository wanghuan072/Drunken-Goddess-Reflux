import { settleGlasses, settlePair, type Round } from "./roulette.ts";

export const pukeyKissLevels = [1,2,3,4] as const;
export type PukeyKissLevel = (typeof pukeyKissLevels)[number];

export function pukeyKissRequirement(playerLimit: number, level: PukeyKissLevel) {
  return Math.max(0,playerLimit-(5-level));
}

export function compareCardPlay(round: Round, mode: string, pick: number) {
  const other = [0,1,2].filter(i=>i!==pick);
  const standard = other.map(femme=>({label:"Single shot · Femme takes glass "+(femme+1),...settlePair(round,pick,femme)}));
  switch (mode) {
    case "check":
      return [...standard,...other.map(femme=>({label:"Breakthrough · break selected glass, Femme takes "+(femme+1),...settlePair(round,null,femme)}))];
    case "double-fist":
      return [{label:"Double-Fist · leave selected glass to Femme",...settleGlasses(round,other,[pick])},...other.map(player=>({label:"Single shot · take glass "+(player+1)+", Femme takes "+(pick+1),...settlePair(round,player,pick)}))];
    case "bell":
      return [{label:"Bell succeeds · Femme takes both remaining glasses",...settleGlasses(round,[pick],other)},...standard.map(row=>({...row,label:row.label.replace("Single shot","Bell fails")}))];
    case "blessing-double": {
      const glasses: Round["glasses"] = [...round.glasses];
      glasses[pick] *= 2;
      return [{label:"Blessing ×2 → Double-Fist · feed the boosted glass",...settleGlasses({...round,glasses},other,[pick])},{label:"Double-Fist alone · same glass allocation",...settleGlasses(round,other,[pick])}];
    }
    case "pukey-kiss":
      return [
        ...other.map(femme=>({
          label:"Pukey Kiss · Femme takes glass "+(femme+1),
          ...(round.glasses[pick]<0||round.femme+round.glasses[femme]<0
            ? {player:null,femme:null,outcome:"unverified" as const}
            : settleGlasses(round,[],[pick,femme])),
        })),
        ...standard,
      ];
    case "cool-off": {
      const cooled = {...round,player:Math.max(0,round.player-8),playerLimit:round.playerLimit-3};
      return [...standard,...other.map(femme=>({label:"Cool Off first · Femme takes glass "+(femme+1)+" · your new cap "+cooled.playerLimit,...settlePair(cooled,pick,femme)}))];
    }
    default:
      return standard;
  }
}
