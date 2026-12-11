import data from "@/data/strategy/playbook.json";

export type CardNote = {
  role: string;
  use: string;
  pitfall: string;
  upgrade: string;
  ranks: (string | number)[][];
  example: { title: string; setup: string; steps: string[] };
  pairing: { card: string; description: string };
};
export const cardNotes: Record<string,CardNote|undefined> = data.cards;
export const tactics = data.tactics;
