export const gameplay = {
  "femme-table": ["Femme Soule waits behind the three glasses at the Pandemonium bar.", "At the table"],
  "challenge-bonus": ["The game displays the bottles and the Challenge Bonus before the glasses are shuffled.", "Challenge Bonus"],
  "check-card": ["Check Lv. 1 is selected while the contents of three glasses are hidden.", "Check Lv. 1 in play"],
  "triple-rule": ["Femme stands behind the counter as the Triple rule is announced.", "Triple rule"],
  "femme-leaning": ["Femme leans over the counter against the glowing pink shelves of Pandemonium.", "Femme at the counter"],
  "bar-mirror": ["The wall mirror and paintings line a corridor in Pandemonium.", "Exploring Pandemonium"],
  stairs: ["A narrow staircase ascends toward a doorway in Pandemonium.", "Stairwell"],
} as const;

export type Shot = keyof typeof gameplay;
export const shotUrl = (shot: Shot) => "/images/gameplay/" + shot + ".webp";

