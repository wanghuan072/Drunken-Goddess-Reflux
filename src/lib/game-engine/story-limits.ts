import progression from "../../data/wiki/progression.json" with { type: "json" };

export const {storyLimits, playerLevels, showdownLimits} = progression;

export function femmeLimit(level: number, round: number, strong: boolean) {
  const limit=storyLimits[level-1]?.[round-1];
  return limit===undefined?undefined:limit*(strong?1.5:1);
}
