import { ArrowRight, FlaskConical, Shield, Target } from "lucide-react";
import { PageLinks, Panel } from "@/components/content/Content";
import { catalog } from "@/lib/data/catalog";
import { tactics, type CardNote } from "@/lib/data/strategy";
import { cardDecisions } from "@/data/strategy/card-decisions";
import { cardQuestions } from "@/data/strategy/card-questions";
import s from "@/style/strategy.module.css";
import GameplayShot from "@/components/content/GameplayShot";
import layout from "@/style/page/field-guide.module.css";

const titleFor = (slug:string) => catalog.cards.find(card=>card.slug===slug)?.name??slug;

export function Playbook() {
  return <Panel title="Use the cards in your next duel">
    <div className={s.cards}>
      <a href="/game-info/gameplay#turn-order"><Shield/><h3>Survive the next glass</h3><p>Work out what you can drink before you Lock In.</p><ArrowRight size={17}/></a>
      <a href="/guides/best-cards"><Target/><h3>Set up a finishing turn</h3><p>Find the strong glass, boost it and leave it for Femme.</p><ArrowRight size={17}/></a>
      <a href="/game-info/gameplay#beat-femme"><Target/><h3>Beat Femme Soule</h3><p>Compare an ordinary win with a draw or an Overkill finish.</p><ArrowRight size={17}/></a>
      <a href="/guides/best-cards#practice"><FlaskConical/><h3>Practice with known glasses</h3><p>Change the glass allocation and compare the resulting totals and outcomes.</p><ArrowRight size={17}/></a>
    </div>
  </Panel>;
}

export function TurnRules() {
  return <Panel title="How to play a showdown" id="turn-order">
    <div className={layout.turnLayout}><ol className={layout.turnSteps}>
      <li><strong>Read the three bottles.</strong> Before the shuffle, compare each ABV against your gap, calculated as maximum minus current intoxication. A drink equal to the gap reaches your limit.</li>
      <li><strong>Lock In or Change.</strong> Take the free Change if every glass is unsafe or none gives you the finish you need. Extra Changes compete with soul purchases for your coins.</li>
      <li><strong>Play your setup cards.</strong> Use Check after the shuffle if seeing what’s in a glass would change your pick. Play any modifier before a card that sends you straight to glass selection.</li>
      <li><strong>Settle both meters.</strong> You select first, and Femme drinks from the remaining glasses. A simultaneous cap is a draw. If only Femme reaches her cap, you win. Add ten more to her cap for the Overkill target.</li>
      <li><strong>Continue if both totals are below their limits.</strong> Carry both meters forward. If you drank a House Special, look for its card in the next draw phase. If Femme has reached her third glass since the last Deception prompt, check the new rule before picking again.</li>
      <li><strong>Explore the result.</strong> A win sends you back into the bar. A loss with a candle leads to the restroom. Look for soul upgrades and use the wall mirror when a story key becomes available.</li>
    </ol>
    <div className={layout.turnExample}><GameplayShot shot="check-card"/><h3>Only one glass is safe</h3><p>At <strong>10/14</strong> with drinks worth <strong>1, 5 and 9</strong>, you need the 1. Revealing the 9 rules out one glass but leaves you guessing between the other two. Before you Lock In, use the free Change if you’d rather look for two safe picks.</p><a href="/guides/best-cards#practice">Try this turn in the Card Lab →</a></div></div>
  </Panel>;
}

export function ComboGuide() {
  return <Panel title="Card combinations by objective" id="combinations">
    <div className={s.cards}>{tactics.map(tactic=><article className={s.tactic} key={tactic.id} id={tactic.id}>
      <span className={s.goal}>{tactic.goal}</span><h3>{tactic.name}</h3>
      <ul className={s.chips} aria-label="Cards in play order">{tactic.cards.map(card=><li key={card}><a href={"/cards/"+card}>{titleFor(card)}</a></li>)}</ul>
      <p>{tactic.steps}</p>
      <details><summary>Worked example</summary><p><strong>You {tactic.meters[0]}/{tactic.meters[1]} · Femme {tactic.meters[2]}/{tactic.meters[3]}</strong> · Glasses {tactic.glasses.join(", ")} ABV</p><p>{tactic.lesson}</p></details>
    </article>)}</div>
    <p><a href="#practice">Compare the glass choices with the practice examples →</a></p>
  </Panel>;
}

export function CardDetails({ slug, note, isStatus, scenarioId }: { slug:string;note:CardNote;isStatus:boolean;scenarioId?:string }) {
  const combos = tactics.filter(tactic=>tactic.cards.includes(slug));
  const {example, pairing} = note;
  return <>
    <Panel title={isStatus?"How it changes your pick":"When to play it"}>
      <p>{note.use}</p>
      <p>{note.pitfall}</p>
    </Panel>
    <Panel id="worked-turn" title="Worked turn">
      <div className={s.example}>
        <h3>{example.title}</h3>
        <p><strong>{example.setup}</strong></p>
        <p>Example with no other active modifiers.</p>
      </div>
      <ol className={s.turn}>{example.steps.map(step=><li key={step}>{step}</li>)}</ol>
      {scenarioId&&<a href={`/guides/best-cards?scenario=${scenarioId}#practice`}>Practice a related turn in the Card Lab →</a>}
    </Panel>
    <Panel id="card-levels" title={isStatus?"Status effects by level":"Effects by card level"}>
      {!isStatus&&<p>Upgrade with <strong>{note.upgrade}</strong>. Check the requirement on your card if an active Deception changes it.</p>}
      <div className={s.table}><table><thead><tr><th scope="col">Level</th>{!isStatus&&<th scope="col">Required intoxication</th>}<th scope="col">Effect</th></tr></thead><tbody>{note.ranks.map(([minimum,effect],i)=><tr key={i}><th scope="row">{i===3?"MAX":i+1}</th>{!isStatus&&<td>{minimum}</td>}<td>{effect}</td></tr>)}</tbody></table></div>
    </Panel>
    <Panel id="card-pairing" title={`Playing with ${titleFor(pairing.card)}`}>
      <p>{pairing.description}</p>
      <p><a href={`/cards/${pairing.card}`}>See how {titleFor(pairing.card)} works →</a></p>
      {combos.length>0&&<PageLinks entries={combos.map(tactic=>({href:"/guides/best-cards#"+tactic.id,name:tactic.name,description:tactic.goal}))}/>}
    </Panel>
    {cardDecisions[slug]?.map(([heading,...paragraphs])=><Panel title={heading} key={heading}>
      {paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
    </Panel>)}
    {cardQuestions[slug]&&<Panel title={`${titleFor(slug)} questions at the table`}>
      <dl>{cardQuestions[slug].map(([question,answer])=><div key={question}>
        <dt><strong>{question}</strong></dt><dd>{answer}</dd>
      </div>)}</dl>
    </Panel>}
  </>;
}

const reference: Record<string,[string,string,string][]> = {
  drinks:[
    ["What Water changes","At a base value of −3, Water can buy room instead of filling the meter. Giving that glass to Femme can undo progress toward the finish.","/wiki/drinks#water"],
    ["When to leave a 9","If Femme needs nine or less, Hellspirytus can finish. It produces Overkill only when the final total is at least ten above her maximum.","/wiki/drinks#hellspirytus"],
    ["How to choose a House Special","Asmoretto and Satavodka are valuable for what they draw. Check the card you need before spending coins or giving a special drink away.","/wiki/souls"],
  ],
  deceptions:[
    ["Double and Triple","Recheck every glass against both meters. A 5 becomes 10 or 15 respectively, so the same set may become lethal.","/game-info/gameplay#rules"],
    ["Brain Fog and Trick Tax","Read the current requirement and cost before committing to a card chain. Consider changing the rule when a turn depends on a key card.","/wiki/deceptions#brain-fog"],
    ["Last Call","Target Femme’s limit plus ten. A drink that merely reaches her cap can return her to six below it instead of ending the match.","/wiki/deceptions#last-call"],
    ["Astaquila","Watch for it after picking up the Goddess Fragment in Level 3. Femme’s remaining intoxication after the rule halves it is the drink’s ABV.","/wiki/deceptions#astaquila"],
    ["Blind Shuffle","Plan the turn around the glasses if your usable cards are face down. Prioritize a safe pick when you can’t identify the card your opening play needs.","/wiki/deceptions#blind-shuffle"],
  ],
  souls:[
    ["Choose a soul rank","A rank I Sin Soul opens the matching House Special. Ranks II–IV unlock stronger card effects when you meet their intoxication requirements. Rank V raises the drink’s chance of appearing in the next round.","/wiki/souls#upgrades"],
    ["Keep the door routes separate","Cursed Souls increase capacity and Change allowance. Collect the full set after seeing Riveder Le Stelle if you want both door branches.","/endings#cocytus"],
    ["Unlock a Level 4 route","Lustful Soul I puts Asmoretto into rotation. Get Pukey Kiss, play it and win that duel for the fragment.","/guides/goddess-fragment"],
  ],
};

export function WikiDecisions({ category }: { category:string }) {
  const entries=reference[category];
  if (!entries) return null;
  return <Panel title="Apply this at the table"><PageLinks entries={entries.map(([name,description,href])=>({name,description,href}))}/></Panel>;
}
