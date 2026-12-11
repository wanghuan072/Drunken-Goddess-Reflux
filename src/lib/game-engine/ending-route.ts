export const stages = ["Level 1","Level 2","Level 3","Level 3 · three wins","Level 4","Level 4 · three wins","99 Showdowns"] as const;

export const routeMilestones = [
  ["items:silver-key","Silver Key collected"],
  ["items:golden-key","Golden Key collected"],
  ["items:goddess-fragment","Goddess Fragment collected"],
  ["souls:cursed-soul-i","Cursed Soul I"],
  ["souls:cursed-soul-ii","Cursed Soul II"],
  ["souls:cursed-soul-iii","Cursed Soul III"],
  ["endings:riveder-le-stelle","Riveder Le Stelle seen"],
  ["endings:paradise-lost","Paradise Lost seen"],
] as const;

type Advice = {message:string; href?:string};
const room = ["lussuria","pandoras-box","goddess-regained","paradise-lost"];
const door = ["cocytus","riveder-le-stelle","behold-hell-is-within-you","goddess-regained","paradise-lost"];
const finale = ["goddess-regained","paradise-lost"];

export function routeAdvice(target: string, stage: number, saved: ReadonlySet<string>): Advice | undefined {
  if (saved.has("endings:"+target)) return {message:"This ending is already marked as unlocked in your tracker."};
  if (target==="a-toast-to-hell") {
    if (!saved.has("endings:paradise-lost") && stage<6) return {message:"Unlock Paradise Lost to open 99 Showdowns in Hell.",href:"/endings#paradise-lost"};
    return {message:"Open 99 Showdowns from the title screen and plan your path to the final match. Round 99 requires a win.",href:"/wiki/progression#showdowns"};
  }
  if (door.includes(target) && stage<4) {
    if (!saved.has("items:silver-key")) return {message:"Collect the Silver Soul at the bar mirror after three Level 1 wins.",href:"/wiki/progression#silver-key"};
    if (!saved.has("items:golden-key")) return {message:"Collect the Golden Soul at the mirror after three Level 2 wins.",href:"/wiki/progression#golden-key"};
  }
  if (room.includes(target) && stage<2) return {message:"Reach story Level 3, then aim for an Overkill to open Femme’s room.",href:"/guides/best-cards#overkill"};
  if (door.includes(target) && stage<3) return {message:"Win three Level 3 matches to get both keys back.",href:"/wiki/progression#items"};
  if ((target==="cocytus"||target==="riveder-le-stelle") && stage>=4) return {message:"The two-key door choice belongs to Level 3. Return to a run at that branch before using this checklist.",href:"/endings#riveder-le-stelle"};
  const allCursed=["i","ii","iii"].every(rank=>saved.has("souls:cursed-soul-"+rank));
  if (target==="cocytus" && !allCursed) return {message:"Collect all three Cursed Souls from the restroom mirror, then choose to open the door.",href:"/wiki/souls#cursed-soul-i"};
  if (target==="riveder-le-stelle" && allCursed) return {message:"The full Cursed Soul set leads to Cocytus. Use a run without the full set for Riveder Le Stelle.",href:"/endings#cocytus"};
  if (target==="behold-hell-is-within-you") {
    if (stage>=4) return {message:"This branch is selected at the Level 3 stool. Review the alternate choice before advancing to Level 4 in a run.",href:"/endings#behold-hell-is-within-you"};
    if (!saved.has("endings:riveder-le-stelle")) return {message:"Follow the two-key route until the Close Hell option is available.",href:"/endings#riveder-le-stelle"};
    if (saved.has("items:goddess-fragment")) return {message:"With the fragment in hand, use the reported alternate choice to fear the pain of reality.",href:"/endings#behold-hell-is-within-you"};
  }
  if (finale.includes(target) && stage<4 && !saved.has("items:goddess-fragment")) return {message:"Get the Goddess Fragment by using Pukey Kiss in a duel you win, then collect the fragment.",href:"/guides/goddess-fragment"};
  if (finale.includes(target) && stage<4) return {message:"At the Level 3 stool, choose to close Hell and accept the pain of reality.",href:"/endings#"+target};
  if (finale.includes(target) && stage===4) return {message:"Win three Level 4 matches to reach the final glass choice.",href:"/wiki/progression#femme-limits"};
  if (finale.includes(target) && stage===5) return {message:target==="goddess-regained"?"Choose Close Hell at the final glass.":"Choose Keep Toasting at the final glass."};
  if (finale.includes(target) && stage===6) return {message:"Return to the story finale for this ending. The 99 Showdowns mode has a separate ending.",href:"/endings#"+target};
  return undefined;
}
