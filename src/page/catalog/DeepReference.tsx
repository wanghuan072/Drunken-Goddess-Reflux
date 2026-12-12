import Image from "next/image";
import GameplayShot from "@/components/content/GameplayShot";
import layout from "@/style/page/field-guide.module.css";
import { Panel } from "@/components/content/Content";
import { catalog } from "@/lib/data/catalog";
import { showdownLimits, storyLimits } from "@/lib/game-engine/story-limits";
import styles from "@/style/strategy.module.css";

const cardNames = new Map(catalog.cards.map(({slug,name})=>[slug,name]));

export function CardRankNotes() {
  return <Panel title="Pick the rank you can actually reach">
      <h3>Compare the upgrade to your safe range</h3>
      <p>At a player cap of 20, your highest safe total is 19. Lv. 2 Check at 13, Double-Fist and Cool Off at 14, and Doping at 13 can fit that range if unlocked. Lv. 2 Blessing and Bell both require 22, so those ranks cannot be reached at that cap without a change to the normal requirement or limit. A stronger multiplier on your collection screen does nothing for a finish if the card in hand stays grey. Plan with the drawable rank and the meter you have.</p>
      <p>Consider how you arrive at the threshold. At 8/15 with a plain 5, you can drink it to reach 13 and meet base Bell’s 10 on the next turn if play continues. At 10/15 the same drink hits the cap before the next draw. A base 1 can bring you to 11 safely, so Belphemead can be easier to take while already eligible. A different early soul may suit a player who keeps losing to their own meter, especially if the main need is to skip a glass rather than to increase Femme’s total.</p>
      <h3>Stop once you have the finish</h3>
      <p>There is no single mandatory Overkill card. Take Femme at 43/48. She needs 15 gain for Overkill. In a lineup of 1, 5, and 9, even a successful unboosted Bell leaves her at 57, one short. A Lv. 1 Blessing on the 9 can go to 18, enough by itself. If you have space for the 1 and 5, Double-Fist can send it to her. If you can only drink the 1, Bell may still send both, but a base failure could leave her the ordinary 5. Judge the lineup and your hand together.</p>
      <p>If a Deception changes the displayed values, recalculate before choosing. A boosted glass from a rule can already meet the finish you were going to build with Blessing. Conversely, Brain Fog can keep that card out of reach. In either situation, save the remaining setup cards when the cups already give you a safe result. See the <a href="/guides/best-cards#combo-matchups">card matchup examples</a> for ways to force the allocation.</p>
    </Panel>;
}

const checkpoints = [
  ["First restroom visit", "Player LEVEL 3 starts with one candle", "Lose with a candle available", "If you picked an unsafe shot and Femme also reached her cap, you drew. A draw cannot bring you to the restroom mirror."],
  ["One opening card", "Player LEVEL 6 also raises cap to 20 and allows a four-card hand", "Reach the player milestone", "At a 20 cap, 19 is the highest safe total. A 22 requirement cannot fit normally, even if you can sometimes draw an opening card."],
  ["Larger story safety net", "Player LEVEL 10 grants three candles at cap 24", "Use candles for separate qualifying losses", "Check the candle counter on entry. The level bonus explains how many you can start with, not how many are still in the current run."],
  ["Two cards at the start", "Player LEVEL 15 starts with two cards at cap 29", "Check the unlocked rank and opening hand", "A threshold at 26 can fit this cap, but 34 cannot. A held card still needs its activation total after the bottles are locked."],
  ["High end of the player table", "Player LEVEL 20 shows cap 34 and hand limit seven", "Read the threshold before planning a MAX play", "At an unmodified cap of 34, a fixed requirement of 34 is already out of safe range. Use the displayed cap and modifiers for the actual duel."],
] as const;

const showdownRuns = showdownLimits.reduce<{start:number; end:number; limit:number}[]>((runs, limit, index)=>{
  const round = index + 1;
  const last = runs.at(-1);
  if (last&&limit===last.limit+round-last.start) last.end=round;
  else runs.push({start:round,end:round,limit});
  return runs;
},[]);

export function ProgressionReference() {
  return <>
    <Panel title="Which milestone opens your next action?" id="milestones">
      <div className={layout.milestones}>{checkpoints.map(([name, stats, action, warning])=><article key={name}>
        <h3>{name}</h3><p className={layout.requirement}>{stats}</p><p><strong>{action}.</strong> {warning}</p>
      </article>)}</div>
      <div className={layout.workedFeature}>
        <div className={layout.keySequence}>
          <div><Image src="/images/wiki/items/silver-key.webp" alt="Silver Soul key collected after three Level 1 wins" width={320} height={320} unoptimized/></div>
          <div><Image src="/images/wiki/items/golden-key.webp" alt="Golden Soul key collected after three Level 2 wins" width={320} height={320} unoptimized/></div>
        </div>
        <div><h3>You won three times but still cannot advance</h3>
      <p>Count wins in the current set, then check which interaction moves you forward. After the first three wins the wall mirror gives the Silver Soul. After the next three in Level 2 it gives the Golden Soul. Go to the wall mirror even if you already see a higher Player LEVEL. The key is an object to pick up. At story Level 3, Femme takes both keys and returns them after the third win, so the inventory can be empty in the middle of a valid Level 3 run. Look at the stool once she has returned them.</p>
      <p>The same return to the stool offers different branches. Opening the exit checks the two keys and the number of Cursed Souls. Closing Hell checks the Goddess Fragment, then your response about the pain of reality. Three wins in Level 3 do not give you that fragment. To get it, visit Femme after a qualifying Overkill, add Asmoretto, and win after using Pukey Kiss. Pick up the dropped item before leaving. See the <a href="/guides/goddess-fragment">third-key walkthrough</a> for hand and bottle requirements.</p>
      </div></div>
      <h3>When to spend coins on a different lineup</h3>
      <p>Start with the free Change, then compare the next reroll cost with the purchase you are saving for. At Level 3 a paid Change starts at 30. A player holding 70 coins and saving 50 for Lustful Soul I can spend 20 before dipping into the soul budget, so a 30-coin Change would leave only 40. A 50-coin soul and a 30-coin Change need at least 80 together at base prices. Use the shown costs if a rule or soul changes them.</p>
      <p>The next required match win and the next planned upgrade can point in different directions. If the current three glasses already give you a safe finish, take it when a story key is your goal. If you need a match in which you actually play Pukey Kiss, first verify Asmoretto was added to the pool and you can survive drinking it. Paying for another bottle set before taking Lustful Soul I cannot fix a bottle that has not been unlocked. Likewise, a paid bottle Change cannot swap the active Deception. Those are separate decisions and spend opportunities.</p>
    </Panel>
    <Panel title="Story finish targets and postgame jumps" id="limit-reference">
      <p>The table compares total intoxication needed on Femme for an Overkill in an ordinary duel, not the amount you must add from the glass. Subtract her current total to find the amount still needed. For example, in Level 3 round three on Straight, 78 is the cap and 88 is Overkill. At 77 you still need 11. A single 9 reaches 86 and wins without opening the room. With Strong on the same round, the cap is 117 and the Overkill target is 127, so check the difficulty before using someone else’s example.</p>
      <div className={styles.table} tabIndex={0} role="region" aria-label="Story Overkill targets"><table>
        <thead><tr><th scope="col">Story level</th><th scope="col">Straight · rounds 1–3</th><th scope="col">Strong · rounds 1–3</th></tr></thead>
        <tbody>{storyLimits.map((limits,index)=><tr key={index}><th scope="row">{index+1}</th><td>{limits.map(limit=>limit+10).join(" / ")}</td><td>{limits.map(limit=>limit*1.5+10).join(" / ")}</td></tr>)}</tbody>
      </table></div>
      <h3>Check where a postgame skip lands</h3>
      <p>In 99 Showdowns, find your current round in the table and add one to the listed starting limit for each step inside that row. For example, rounds 90 through 98 start at 230 and end at 238. Round 99 starts a new row at 258. Use the destination’s row if you plan on skipping. A five-round skip from 94 reaches 99 for 400 coins and leaves one win. At 95, both paid skips would take you past the final round. At 89, a ten-round skip can instead reach 99 for 800.</p>
      <div className={styles.table} tabIndex={0} role="region" aria-label="Postgame limits by group"><table>
        <thead><tr><th scope="col">Round range</th><th scope="col">Femme limit at start</th><th scope="col">Femme limit at end</th><th scope="col">Increase entering range</th></tr></thead>
        <tbody>{showdownRuns.map(({start,end,limit})=><tr key={start}><th scope="row">{start===end?start:`${start}–${end}`}</th><td>{limit}</td><td>{showdownLimits[end-1]}</td><td>{start===1?"Opening cap":limit-showdownLimits[start-2]}</td></tr>)}</tbody>
      </table></div>
      <p>If your balance is 750 on round 89, you are 50 short of skipping directly to 99. A five-round skip is affordable, takes you to 94, and leaves you 350 coins, still 50 shy of a second five-round skip. Neither route removes the last win. If your target is A Toast to Hell, budget around finishing round 99. With Femme at 250/258, a plain 9 can win at 259 if your own glass is safe. For an ordinary Overkill from that state you need 18. That extra margin is unnecessary for the ending itself.</p>
    </Panel>
  </>;
}

const matchups = [
  [["check"], "Find one safe cup", "Check before selecting; leave the rest of the hand alone if one reveal solves the pick", "Player 12/16 with 1, 5, 9. Take the revealed 1 for 13/16.", "If you reveal a 5, the position of the 1 is still unknown. Spend another reveal or use a safe alternative if you have one."],
  [["check","double-fist"], "Force the high cup onto Femme", "Check → Double-Fist", "Player 10/20 with 1, 5, 9. Take 1 and 5 for 16/20. Femme at 23/30 reaches 32 on the 9.", "At 14/20, the same pair reaches the player cap. Use one cup or skip the drink."],
  [["check","demons-blessing","double-fist"], "Overkill with one outgoing glass", "Check → Demon’s Blessing → Double-Fist", "Player 12/24 with 1, 5, 9. The player pair adds 6. Lv. 1 Blessing turns the 9 into 18, sending Femme from 24/30 to 42.", "If the boost lands on the 1 instead, the largest glass remains 9. Recalculate before treating the hand as a finisher."],
  [["check","bell-of-confusion"], "Overkill with two outgoing glasses", "Check → Bell of Confusion, with Blessing first if the pair needs more", "At Femme 26/30 with 1, 5, 9, leave 5 and 9 for a combined 14. Take the 1.", "A base Bell failure leaves only one shot. Either hits the cap here, but neither reaches 40."],
  [["check","breakthrough"], "Skip your cup and still win", "Check if needed → Breakthrough", "Player 13/14 with 1, 5, 9. Break the 1. At Femme 23/28 either remaining drink is enough.", "At Femme 22/28, the 5 comes up one short. The same move keeps you alive without guaranteeing a win."],
  [["check","pukey-kiss"], "Win while spending a route card", "Check → arrange a positive glass → Pukey Kiss", "At 21/25 and Femme 35/39 with 1, 5, 9, select the 9. Femme’s own shot gives her a finish at 45 or 49.", "Use a positive glass for a transfer you can calculate. The recipient of the −3 when you pick Water yourself is unconfirmed."],
] as const;

export function ComboScenarios() {
  return <>
    <Panel title="Drunken Goddess Reflux best cards by matchup" id="combo-matchups">
      <p>Choose a finish before choosing a hand. The Drunken Goddess Reflux best cards for a forced win are different from the cards that keep a narrow meter alive. The combinations below assume baseline ranks and no glass or requirement modifier unless noted. Read the values in your game if a Deception is active.</p>
      <div className={layout.matchups}>{matchups.map(([cards,goal,order,example,failure])=><article key={goal}>
        <h3>{goal}</h3>
        <div className={layout.cardHand}>{cards.map(slug=><a key={slug} href={`/cards/${slug}`}>
          <Image src={`/images/cards/thumbs/${slug}.webp`} width={226} height={400} alt={`${cardNames.get(slug)} Lv. 1 card artwork`} unoptimized/>
        </a>)}</div>
        <p className={layout.requirement}>{order}</p>
        <p>{example}</p><p className={layout.caution}>{failure}</p>
      </article>)}</div>
    </Panel>
    <Panel title="Calculate the finish before you commit">
      <h3>Bell wins the match but can miss Overkill</h3>
      <p>Use the third Straight duel of Level 3 as a test. Suppose Femme is at 75/78, you are at 17/25, and the lineup is 1, 5, 9. She needs three for a normal finish and thirteen for Overkill. If you take the 1, a successful Lv. 1 Bell sends both remaining shots for 89. On failure, 5 reaches 80 and 9 reaches 84. Both give a win, but neither unlocks the room. A base Blessing on the 9 makes it an 18 before selection. Bell still has a failure branch where only the 5 lands.</p>
      <p>With the same starting meters and a known 9, Check followed by Blessing and Double-Fist can take that failure branch out. Double-Fist leaves the 18, and the two smaller drinks take you from 17 to 23, staying under 25. Femme reaches 93. If you begin at 19/25, those two glasses now reach your cap. That makes the same allocation a draw even though Femme still goes far above hers. With only Bell left, ask whether it is worth accepting a normal win or whether you can wait for a different lineup.</p>
      <div className={layout.workedFeature}><GameplayShot shot="triple-rule"/><div>
      <h3>Preserve the last playable card under a Deception</h3>
      <p>Suppose you have Check and Breakthrough at 13/15, with a set worth 1, 5, and 9 at base. Under Double, those glasses become 2, 10, and 18. All three reach your cap. If you need survival, locate and break the 2 when doing so leaves two shots Femme cannot survive. At Femme 23/30, even the 10 finishes her. Under a requirement increase, check that your Breakthrough is playable before spending Check. A revealed cup helps you only if you can act on the reveal. If you have not locked in, a Change can still produce a different set.</p>
      </div></div>
      <h3>Keep two different turns in mind when drawing a special</h3>
      <p>Take Mammotreau to draw Blessing for a later turn, not for the drink you are already choosing. At 11/20 its base 5 moves you to 16 and leaves four points of room, so the next turn can meet Blessing’s 10-point requirement but may not fit a Double-Fist pair. Belphemead’s base 1 arrives at 12/20 from the same starting value and can set up a Bell instead. Read Femme’s current gap before drawing toward either play. If the remaining glasses end the duel now, you will not get to use the card in a following turn of that duel.</p>
      <p>For an example with the next turn already on the table, suppose you are at 16/20 and Femme is at 32/42. She needs ten to lose and twenty for Overkill. An 18 from Lv. 1 Blessing gives a normal win by itself, just short of Overkill. With 1, 5, and the newly boosted 18, a successful Bell can deliver both larger glasses for 55. If Bell fails and she drinks the 5, the match continues. Double-Fist with the 1 and 5 would take you to 22/20. If you only need a safe result now, taking the 1 without committing more cards is a valid choice.</p>
      <h3>Choose the combo for the route you are on</h3>
      <p>The Drunken Goddess Reflux best cards shortlist changes once the room is open. Save the boost and two-glass setups for a duel that needs extra margin. For the Goddess Fragment, a normal win after using Pukey Kiss is enough. Use Check before the kiss when you cannot tell which cup holds the positive shot you need. If Femme will fall to her cap from either of the remaining glasses after the transfer, there is no reason to wait for another Bell or Blessing draw. Then collect the fragment at the result before you move on. The <a href="/guides/goddess-fragment">Goddess Fragment walkthrough</a> covers what to do at the stool afterward.</p>
    </Panel>
  </>;
}
