export type Outcome = "victory" | "defeat" | "draw" | "overkill" | "continue";
export const outcomes: Outcome[] = ["victory","defeat","draw","overkill","continue"];
export type Round = {
  player: number;
  playerLimit: number;
  femme: number;
  femmeLimit: number;
  glasses: [number,number,number];
  double: boolean;
  triple?: boolean;
};
export const example: Round = {player:21,playerLimit:45,femme:31,femmeLimit:50,glasses:[5,17,30],double:false};

export function validRound(round: Round) {
  const {player,playerLimit,femme,femmeLimit,glasses} = round;
  return Number.isFinite(playerLimit) && Number.isFinite(femmeLimit) && playerLimit>0 && femmeLimit>0 &&
    Number.isFinite(player) && player>=0 && player<playerLimit &&
    Number.isFinite(femme) && femme>=0 && femme<femmeLimit &&
    glasses.every(value=>Number.isFinite(value) && value>=-3 && value<=100);
}

export function settlePair(round: Round, playerPick: number | null, femmePick: number) {
  return settleGlasses(round,playerPick === null ? [] : [playerPick],[femmePick]);
}

export function settleGlasses(round: Round, playerPicks: number[], femmePicks: number[]) {
  const multiplier = round.triple ? 3 : round.double ? 2 : 1;
  const player = Math.max(0,round.player + playerPicks.reduce((total,pick)=>total + round.glasses[pick] * multiplier,0));
  const femme = Math.max(0,round.femme + femmePicks.reduce((total,pick)=>total + round.glasses[pick] * multiplier,0));
  let outcome: Outcome = "continue";
  if (player >= round.playerLimit) outcome = femme >= round.femmeLimit ? "draw" : "defeat";
  else if (femme >= round.femmeLimit) outcome = femme >= round.femmeLimit + 10 ? "overkill" : "victory";
  return {player, femme, outcome};
}

export function enumerate(round: Round, playerPick?: number, femmePick?: number) {
  return round.glasses.flatMap((_,p) => round.glasses.flatMap((__,f) =>
    p === f || (playerPick !== undefined && p !== playerPick) || (femmePick !== undefined && f !== femmePick)
      ? [] : [{p,f,...settlePair(round,p,f)}],
  ));
}
