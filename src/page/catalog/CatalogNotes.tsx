import { Panel } from "@/components/content/Content";
import { catalog } from "@/lib/data/catalog";
import { cardNotes } from "@/lib/data/strategy";
import styles from "@/style/strategy.module.css";

export function DrinkNotes() {
  return <>
    <Panel title="Drunken Goddess Reflux Drinks & ABV at the table">
      <p>Subtract your current intoxication from your limit before you look for a safe glass. At 12/17, your gap is five. A 1 brings you to 13/17, a 5 hits 17/17, and a 9 puts you over. Check Femme’s gap separately. If she is already at 42/45, either a 5 or a 9 can beat her while you take the 1. If she is at 39/45, only the 9 can beat her in that lineup. Each example assumes the displayed values have no further modifiers.</p>
      <p>Hellmouth and Hellquila come from the ordinary pool. Hellmouth’s 1 is useful when you need to keep your own gain small. Hellquila’s 5 is the stronger of those two bottles and has a different job when Femme is five away from her limit. Watch for two bottles with the same ABV. If the lineup is 1, 1 and 5, a Check that reveals the 5 tells you the other two values. A Check that reveals either 1 leaves the 5’s position open.</p>
      <p>Water has a base ABV of −3. Look for it under <a href="/wiki/deceptions#water-chaser">Water Chaser</a> or <a href="/wiki/deceptions#armageddon">Armageddon</a>, or create it by using <a href="/cards/heaven-or-hell">Heaven or Hell</a>. With no other effects, Water can take you from 12/17 to 9/17. Femme can get the same three-point relief when she drinks it. If you leave her a choice of Water or a winning shot, keep both outcomes in mind. The recipient of −3 when you choose Water yourself during Pukey Kiss remains unconfirmed.</p>
      <p>Hellspirytus has a base ABV of 9. Its namesake Deception, Armageddon, and Heaven or Hell can put it in a glass. If Femme is at 24/30, a normal 9 puts her at 33/30 and wins. A single base 9 leaves her short of Overkill in an ordinary duel, even if she starts one point below her cap. To Overkill at 24/30 you need 16 from that turn, such as an 18 produced by a Lv. 1 <a href="/cards/demons-blessing">Demon’s Blessing</a> on the 9. Confirm who will take the boosted glass before you commit.</p>
      <p>Astaquila is the exception to the fixed-value list. Look at Femme’s meter after the <a href="/wiki/deceptions#astaquila">Astaquila Deception</a> halves it, then use that remaining number as the drink value. If her meter reads 17 after the rule, work with a 17, even if you remember a different Astaquila from the last turn. On Level 3, watch for it after collecting the Goddess Fragment. The exact minimum meter for the rule to appear remains unconfirmed.</p>
    </Panel>
    <Panel title="Which House Special should you drink yourself?">
      <p>The seven rank-I Sin Souls put different bottles into rotation. Their table value and the card they draw are separate decisions. A Lucifabsinthe, Belphemead, or Asmoretto is worth 1 at base, so each can fit through a narrow gap. Pick Lucifabsinthe when you want the option to change a glass with Heaven or Hell. Pick Belphemead when you want Bell of Confusion to send two glasses to Femme. Pick Asmoretto when you are working on <a href="/guides/goddess-fragment">the Goddess Fragment route</a>. You must drink the special yourself to draw its card in the next draw phase.</p>
      <p>Satavodka, Mammotreau, Leviavit, and Beelzebourbon each start at 5. Satavodka sets up Breakthrough, which can skip your drink on a later turn. Mammotreau draws Demon’s Blessing for a finishing play. Leviavit draws Resetting Shot to exchange eligible cards, and Beelzebourbon draws Doping for Demon’s Liver. At 14/19 a base 5 ends your side of the duel, so receiving any of those cards is a poor reason to take the drink unless you deliberately want that outcome. With no other modifiers the same 5 is safe at 13/19.</p>
      <h3>What to check before Lock In</h3>
      <ol>
        <li>Count how many individual glasses stay below your limit. If only one is safe, decide whether you have a card that can identify it or can skip your drink. Use the free Change if this lineup gives you no workable pick.</li>
        <li>Check whether Femme can survive either remaining glass. If both finish her, you only need to solve your own pick. If exactly one finishes her, you need a way to leave her that glass or make the other choice dangerous too.</li>
        <li>Recompute using the active rule. A base 5 becomes 10 under Double and 15 under Triple. When a drink or card changes the displayed value, use that value for the current shot and the bottle’s base value for a fresh round without the modifier.</li>
        <li>If you are hunting a card or a drink achievement, read the bottle name as well as the value. Asmoretto and Hellmouth can both show 1, but only Asmoretto draws Pukey Kiss. Check a known bottle position if confusing the two would cost you a turn.</li>
      </ol>
    </Panel>
  </>;
}

export function AchievementNotes() {
  return <>
    <Panel title="Drunken Goddess Reflux Steam Achievements by play session">
      <p>Start the checklist with First Toast, Pukey and Drunken Deception. The first is for the opening toast, the second is for winning a showdown, and the third needs an actual card activation. Drawing Check during a drink sequence and using Check in the preparation phase are separate actions. If the condition is to play a card, use it before a terminal card takes you straight to the glass pick.</p>
      <p>Ten visible achievements ask you to drink a particular glass. Take Water or Hellspirytus when the corresponding rules allow them, or use Heaven or Hell to change a glass. For the seven House Specials, match the bottle to its soul at <a href="/wiki/drinks">Drinks &amp; ABV</a>. Prideful opens Lucifabsinthe, Greedy opens Mammotreau, Lustful opens Asmoretto, Envious opens Leviavit, Gluttonous opens Beelzebourbon, Wrathful opens Satavodka, and Slothful opens Belphemead. The drink needs to land in your own glass. Giving it to Femme may win the turn, but her drink does not meet your achievement condition.</p>
      <p>For Astaquila, wait for its Deception and check the resulting strength before trying to drink it. The calculation can make it a hazardous pick when Femme starts the turn high. The rule is listed for Level 3 after the Goddess Fragment and for later play. For Bad Buzz, keep some cards in hand when Hangover appears. The achievement tracks receiving the status, so it does not require a loss under the penalty.</p>
      <p>For <strong>99</strong>, the goal is a glass that displays 99 ABV. Unlock higher multipliers with Greedy Souls and watch the required intoxication on your Demon’s Blessing before shuffling. If you find a strong glass, target it while preparation is still open. Keep track of that position if you plan to win the duel as well. Raising the glass to 99 and drinking it yourself are different goals. Your ordinary cap is much lower than a boosted shot like this can add.</p>
      <p>For Flat Broke, start with the coin balance you actually see and compare it against the current cost of a soul or a paid Change. The first free bottle Change leaves your coin balance untouched. If a rule changes the cost, use the cost on screen. Winning and drawing can add coins, so try to hit zero directly through a displayed purchase or reroll instead of assuming you will still be there after the hand settles.</p>
      <p>One-Night Stand starts with a Level 3 or later Overkill. Finish the showdown at least ten points above Femme’s cap while keeping your own meter below its cap. Look for the room behind the bar when she leaves the table. Pukey Kiss comes later through Asmoretto. Using the card earns the visible achievement. Winning the duel in which you played it and collecting the drop earns the hidden Goddess Fragment achievement.</p>
    </Panel>
    <Panel title="Hidden achievement conditions and easy-to-miss branches">
      <details><summary>Show the 14 hidden Steam achievement conditions</summary>
        <dl>{catalog.achievements.filter(item=>item.type==="Hidden").map(item=><div key={item.slug}><dt><strong>{item.name}</strong></dt><dd>{item.description}</dd></div>)}</dl>
        <h3>Save the two-key door branches in the right order</h3>
        <p>Try the door after Femme returns both keys in Level 3 if you want Riveder Le Stelle. Leave the last Cursed Soul uncollected for that attempt. For I’m In, take all three Cursed Souls before the two-key door choice. Visit the restroom with a candle left each time you need to look for the next soul. The arrival at the restroom itself is the visible Cocytus achievement. Plan a separate empty-candle loss for Perdition rather than relying on your restroom visits to count for both.</p>
        <h3>Use the room visits for more than one route</h3>
        <p>For Pandora’s Box, inspect the painting in Femme’s room while you have access, then the restroom painting, then the painting beside the armor. Lussuria follows repeated room visits, so inspect the first painting before spending those visits if you want both branches. For Darling Died, take the stairs after the relevant heavy loss. For Self-Pollution, follow the Cool Off instructions under <a href="/endings#self-pollution">the Self-Pollution ending</a> and watch what happens to your limit as it falls. That is a separate trigger from simply drinking up to the cap.</p>
        <h3>Separate the finale from the postgame</h3>
        <p>Collect the Goddess Fragment before asking Femme to close Hell if you want the Level 4 route. Accept the pain of reality for Delirium, then win three Level 4 matches before the final choice. Close Hell and Keep Toasting give different endings. After Paradise Lost, start 99 Showdowns in Hell for Engagement Shot. Reaching round 99 is a separate postgame goal, and A Toast to Hell has no dedicated Steam achievement.</p>
      </details>
    </Panel>
  </>;
}

export function CardIndexNotes() {
  return <>
    <Panel title="Drunken Goddess Reflux Cards by intoxication requirement">
      <p>Compare the number on your meter against the requirement in your hand before planning a combo. Lost Souls open higher ranks for the Basic cards. For House Specials, a Sin Soul I adds the matching bottle, while ranks II through IV unlock stronger card effects. You still need the listed intoxication to use the rank in a duel. Femme’s Deceptions can change the requirement displayed at the table.</p>
      <div className={styles.table}><table>
        <thead><tr><th scope="col">Card</th>{["Lv. 1","Lv. 2","Lv. 3","MAX"].map(rank=><th key={rank} scope="col">{rank}</th>)}</tr></thead>
        <tbody>{catalog.cards.map(({name,slug,type})=><tr key={slug}><th scope="row"><a href={`/cards/${slug}`}>{name}</a></th>
          {type==="Status"?<td colSpan={4}>Status applied to your hand</td>:cardNotes[slug]?.ranks.map(([minimum],index)=><td key={index}>{minimum}</td>)}
        </tr>)}</tbody>
      </table></div>
      <p>Pukey Kiss uses a gap to your cap instead of a fixed number. At a limit of 25, the four requirements are 21, 22, 23 and 24. If your cap falls to 22 after Cool Off, compute them from 22 and then check your current intoxication. Cool Off reduces both numbers, so lowering the cap alone does not necessarily make Pukey Kiss available. Demon’s Liver and Bad Buzz act as statuses while active in the hand. Their row has no playable threshold.</p>
    </Panel>
    <Panel title="What to unlock for your next duel">
      <ol>
        <li><strong>Start with the Basic draw.</strong> Check tells you what one glass contains, Double-Fist gives the last glass to Femme, and Cool Off changes both your current meter and cap. Lost Soul I upgrades all three together. If you are losing because you cannot safely reach the stronger card thresholds, get more value out of these lower-threshold plays first.</li>
        <li><strong>Choose an early House Special with a purpose.</strong> Greedy Soul I adds Mammotreau for Demon’s Blessing. Slothful Soul I adds Belphemead for Bell of Confusion. Wrathful Soul I adds Satavodka for Breakthrough. A bigger finishing shot and a way to skip your own shot solve different problems. Decide which one would have helped in your last lost duel before spending coins.</li>
        <li><strong>Consider how much the bottle costs your meter.</strong> Belphemead and Lucifabsinthe start at 1, so they can fit when a 5 would hit your cap. Mammotreau and Satavodka start at 5. If you are already four away from the limit, leave those alone unless a reliable modifier changes the arithmetic.</li>
        <li><strong>Follow the story unlock for Pukey Kiss.</strong> After a Level 3 or later Overkill, visit Femme’s room and take Lustful Soul I when it appears. Drink Asmoretto yourself to draw the card. If you only want the Goddess Fragment, win the match where you activate it. The effect does not need to land the finishing blow.</li>
      </ol>
    </Panel>
    <Panel title="Build Overkill around the glasses in front of you">
      <p>There is no mandatory Overkill card. The finish needs your meter below its limit and Femme’s final total at least ten above hers. If she is at 26/33, the target is 43 and she needs 17 more. A plain 9 cannot do it. Demon’s Blessing at Lv. 1 makes the 9 worth 18, and Double-Fist can let you keep the other two if their sum is safe. Check before applying the boost, since Double-Fist starts selection immediately.</p>
      <p>Bell of Confusion is useful when you can take only one glass safely. At Femme 26/30 and glasses 1, 5 and 9, taking the 1 with a successful Bell gives her 14 and lands at 40. At base rank the bell can fail. In that case both the 5 and 9 still get her over 30, but neither hits 40. If you need the room unlock, plan for the branch where a plain win fails to get it.</p>
      <p>Breakthrough gives you a way to stay below your limit without taking any shot. If one glass lets Femme stay in the match, consider breaking that glass. If she could survive both remaining choices, you’ve bought time for a different turn. Resetting Shot is for a hand that cannot carry out the play you need. Reuse a useful Check before you roll, and save a needed Pukey Kiss instead of trading it out while you close in on its activation threshold.</p>
      <p>Use the <a href="/guides/best-cards#practice">Card Lab’s turn comparisons</a> to try the same pour with a smaller gap or a different pick. A solution that works at 10/20 with a six-point pair can become a draw at 14/20. Check your own meter first, especially when the reason to chain several cards is Overkill.</p>
    </Panel>
  </>;
}

export function RuleNotes() {
  return <Panel title="What to recalculate when two Deceptions are active">
    <p>Check the rule banners immediately after Femme proposes a change. There may be one rule to accept or two to read together. Count the glasses Femme actually drinks as you approach the third one. A turn in which she drinks two contributes more to that counter than a turn in which she drinks one. When the next prompt appears, use the price shown on the current screen. A coin-changing rule can make a remembered Change price a poor guide.</p>
    <h3>Read drink strengths and card costs separately</h3>
    <p>Double and Triple affect the actual pour. At 12/20, a base 5 fits without either rule. Under Double it becomes 10, and under Triple it becomes 15. The same glass is lethal under either of those displayed strengths. A base 1 remains a possible selection in both cases as long as nothing else changes it. Because the glasses are shuffled after Lock In, check whether you have a reliable way to identify the low one before accepting the lineup.</p>
    <p>Brain Fog affects required intoxication. In the documented example it adds 20, so a card with a base requirement of 2 could show a requirement of 22. Trick Tax changes the play cost. When your plan needs Check and another card, read both cards before starting. One may be available while the other is out of reach. Blind Shuffle can leave your cards face down. Its exact trigger remains unconfirmed, so read the rule you see on the table rather than relying on the number of match wins to predict it.</p>
    <h3>Recheck the win condition after a rule change</h3>
    <p>Last Call uses the Overkill target. At Femme 26/30, an ordinary 5 puts her over 30 and still falls short of 40. The rule can send her back to 24, changing which glass you need next. Doubling a 9 with Demon’s Blessing can supply 18 in a plain lineup, enough to get to 44 from 26. A separate card or a both-glasses play is useful only if it actually directs that strength to her. Keep your own pick below your cap.</p>
    <p>Never put a fixed number next to Astaquila when it appears. Its value comes from Femme’s remaining intoxication after the rule halves it. Check the new meter first. A displayed 17 can be the highest glass on a table that otherwise looks familiar. If the rule doesn’t appear on a Level 3 run, check whether you have picked up the Goddess Fragment. You can look at the <a href="/wiki/drinks#astaquila">Astaquila drink entry</a> without assuming the exact unlock threshold for the rule.</p>
    <p>If the rule you accept makes a finishing combo unplayable, decide whether the active bottle lineup still offers a safe plain shot. Water Chaser gives you a way to look for Water, while Inferno Seven and Armageddon alter which bottles might show up. Their presence in the game should be distinguished from exact stage, probability, or trigger claims that the in-game table hasn’t confirmed. Use the visible rule names and values to make the current choice.</p>
  </Panel>;
}

export function ProgressionNotes() {
  return <Panel title="Three things called progress in Drunken Goddess Reflux">
    <h3>Player LEVEL changes what you can begin with</h3>
    <p>Use the <a href="#player-levels">player level table</a> to look up starting candles and cards. These bonuses are separate from the win count for your current story level. A candle gives you a chance to wake up in the restroom after a loss. Losing with none can lead to Perdition. When your immediate goal is a restroom mirror visit, it helps to check the candle count before starting a deliberately risky duel.</p>
    <h3>Story Level decides the key and dialogue triggers</h3>
    <p>At story Level 1, win three times and check the wall mirror for the Silver Soul. At Level 2, repeat the three-win sequence for the Golden Soul. At Level 3, Femme takes both keys and returns them after another three wins. Return to the stool to check which conversation choices are available. If you need to close Hell, The Goddess Fragment is a third item. It is collected after a winning Pukey Kiss match, rather than appearing from the next three-win count.</p>
    <p>Match the limit table to the story phase and difficulty shown for your match. For example, the third Straight match in Level 4 has a Femme limit of 168, giving an ordinary Overkill target of 178. If the chosen difficulty is Strong, the same row gives 252 and the Overkill target is 262. Your own meter still needs to stay under your cap. A draw does not finish the required win. Level 4 requires three separate wins before the game offers the final glass.</p>
    <h3>The postgame starts after a specific ending</h3>
    <p>Choose Keep Toasting in the Level 4 finale to reach Paradise Lost, then look for <a href="#showdowns">99 Showdowns in Hell</a> on the title screen. The postgame has its own round counter and coins. Check the current round before spending on a skip, and retain a playable final showdown. Saving progress here does not stand in for winning the story rounds for a mirror key. If the menu is still missing, verify the ending you actually saw and return to the title screen.</p>
    <p>Use coins for the problem you need to solve next. Bottle Change buys another lineup, changing a Deception buys a new rule prompt, and swallowing a soul may add a bottle or unlock a stronger rank. Keep your target in view. If you are trying to acquire Lustful Soul I for the fragment, spending on every reroll takes money away from that purchase.</p>
  </Panel>;
}
