import { PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import Image from "next/image";
import { publisher, siteUrl } from "@/config/site";
import { modifiedDate } from "@/seo/indexing";
import { catalog, collections, displayName, endings, guides, wikiCategories, wikiCategoryTitles, wikiKeys, type WikiCategory } from "@/lib/data/catalog";
import Collection from "@/page/tools/Collection";
import { canonicalContentHref, wikiHref } from "@/lib/content-links";
import SoulTree from "@/page/tools/SoulTree";
import GameplayShot from "@/components/content/GameplayShot";
import contentStyles from "@/style/content.module.css";
import { shotUrl, type Shot } from "@/config/gameplay-media";
import CardArtwork from "@/components/content/CardArtwork";
import artworkStyles from "@/style/card-artwork.module.css";
import soulArtwork from "@/data/wiki/soul-artwork.json";
import endingArtwork from "@/data/endings/artwork.json";
import EndingArtwork from "@/components/content/EndingArtwork";
import { cardNotes, tactics } from "@/lib/data/strategy";
import { CardDetails, ComboGuide, Playbook, WikiDecisions } from "@/page/catalog/StrategyContent";
import editorial from "@/style/page/editorial.module.css";
import ShowdownBudget from "@/page/tools/ShowdownBudget";
import { storyLimits } from "@/lib/game-engine/story-limits";
import CardPractice from "@/page/tools/CardPractice";
import JsonLd from "@/seo/JsonLd";
import { DrinkStrengthChart, PlayerLevelTable, ShowdownCurve } from "@/page/catalog/WikiDataVisuals";
import { AchievementNotes, CardIndexNotes, DrinkNotes, ProgressionNotes, RuleNotes } from "@/page/catalog/CatalogNotes";

import { cardWorkedTurns } from "@/data/strategy/card-worked-turns";
import { cardOpenings } from "@/data/strategy/card-openings";
import { CardRankNotes, ComboScenarios, ProgressionReference } from "./DeepReference";
import { endingChecks } from "@/data/endings/route-checks";
import layout from "@/style/page/field-guide.module.css";

type Guide = (typeof guides)[number];
type WikiEntry = (typeof catalog)[WikiCategory][number];
const wikiIndex: [string,string][] = [["Wiki","/wiki"]];
const cardsIndex:[string,string][] = [["Cards","/cards"]];
const wikiVisuals: Record<string,{shot:Shot; caption:string; href:string; label:string}> = {
  drinks:{shot:"challenge-bonus",caption:"Before the shuffle, read the bottle lineup to see the possible ABV values. Use the table below to check a drink’s base value and its associated effects.",href:"/game-info/gameplay#turn-order",label:"Read the turn order"},
  souls:{shot:"bar-mirror",caption:"Between showdowns, explore Pandemonium for marked objects and mirrors. Compare the soul types below to see what they unlock or change.",href:"#upgrades",label:"See soul upgrade paths"},
  deceptions:{shot:"triple-rule",caption:"Active Deceptions appear at the table. In this example, Triple changes the numbers you should use when comparing shots.",href:"/game-info/gameplay#rules",label:"Read the showdown rules"},
  achievements:{shot:"stairs",caption:"Steam achievements cover milestones in the bar as well as some story endings. Reveal hidden entries when you are ready to see their names and conditions.",href:"#achievement-list",label:"Open the achievement checklist"},
  progression:{shot:"femme-table",caption:"Read the two limits shown at the table before choosing a shot. Use the story-round table to look up Femme’s limit for each difficulty.",href:"#femme-limits",label:"Compare story-round limits"},
};
const endingsIndex: [string,string][] = [["Endings","/endings"]];
const guidesIndex: [string,string][] = [["Guides","/guides"]];
const routeLinks = [{href:"/guides/goddess-fragment",name:"Goddess Fragment walkthrough"},{href:"/wiki/progression#items",name:"Story keys and items"}];
const guideShots: Record<string,Shot> = {"best-cards":"check-card","goddess-fragment":"bar-mirror"};
const guideList = guides.map(guide=>({...guide,href:"/guides/"+guide.slug,image:shotUrl(guideShots[guide.slug])}));
const soulImages: Readonly<Partial<Record<string,string>>> = soulArtwork;
const endingImages: Readonly<Partial<Record<string,(typeof endingArtwork)[keyof typeof endingArtwork]>>> = endingArtwork;
const cardLinkNames = [...catalog.cards,...catalog.drinks,...catalog.souls,...catalog.deceptions];
const wikiIntroductions = {
  drinks: "The 12 Drunken Goddess Reflux drinks range from Water at −3 to Astaquila, whose strength changes with Femme’s meter. Compare their base strengths, see which souls add House Specials, and check how Femme’s rules change what you can safely drink.",
  achievements: "Track all 35 Drunken Goddess Reflux achievements, including Steam unlocks for drinks, card plays, and story decisions. Open the spoiler controls when you want to see the hidden achievements and their conditions.",
  souls: "Drunken Goddess Reflux Souls can add drinks to the table, unlock stronger cards, or change your limit. See which upgrade you need before you spend your coins.",
  deceptions: "Drunken Goddess Reflux Deceptions change the duel after Femme drinks her third glass. Look up what a rule does to your hand, the glasses, or the conditions for a win.",
  progression: "Drunken Goddess Reflux Progression covers player levels, story keys and 99 Showdowns. Check the next limit or unlock before choosing how to spend your coins.",
};
const wikiHeadings = {
  drinks: "Drunken Goddess Reflux Drinks & ABV",
  achievements: "Drunken Goddess Reflux Steam Achievements Checklist",
  souls: "Drunken Goddess Reflux Souls, Unlocks & Upgrades",
  deceptions: "Drunken Goddess Reflux Deceptions: Femme’s Table Rules",
  progression: "Drunken Goddess Reflux Progression, Keys & 99 Showdowns",
};

function ItemList({ entries }: { entries: {name:string;href:string}[] }) {
  return <JsonLd value={{"@type":"ItemList",itemListElement:entries.map(({name,href},index)=>({"@type":"ListItem",position:index+1,name,...(siteUrl?{url:siteUrl+href}:{})}))}}/>;
}

export function WikiPage() {
  const entries = wikiKeys.map(key=>({href:"/wiki/"+key,name:displayName(key),description:wikiCategories[key],image:wikiVisuals[key]&&shotUrl(wikiVisuals[key].shot)}));
  return <PageFrame trail={wikiIndex} title="Drunken Goddess Reflux Wiki" description="Use the Drunken Goddess Reflux Wiki to look up drinks, souls, and rules of Pandemonium, plus progression milestones, achievements, and ending items.">
    <Panel title="Find your next unlock in the Drunken Goddess Reflux Wiki"><div className={contentStyles.wikiIndex}><PageLinks entries={entries}/></div><p>Stuck at the door? Check <a href="/wiki/progression#items">where to get the Silver Key, Golden Key and Goddess Fragment</a>. If you already have a card in hand, <a href="/cards">look up its effect and requirements</a>.</p></Panel>
    <Panel title="From a soul to a card"><ul className={editorial.routeStrip}>
      <li><Image src="/images/wiki/souls/lustful-soul.webp" width={256} height={256} alt="Lustful Soul icon from the in-game soul menu" unoptimized/><a href="/wiki/souls#lustful-soul-i">Lustful Soul I</a><small>Introduces Asmoretto to the bottle pool.</small></li>
      <li><Image src="/images/wiki/drinks/asmoretto.webp" width={320} height={320} alt="Asmoretto House Special bottle" unoptimized/><a href="/wiki/drinks#asmoretto">Asmoretto</a><small>Drink it to draw Pukey Kiss.</small></li>
      <li><Image src="/images/cards/thumbs/pukey-kiss.webp" width={226} height={400} alt="Pukey Kiss Lv. 1 card from Drunken Goddess Reflux" unoptimized/><a href="/cards/pukey-kiss">Pukey Kiss</a><small>Play it in a winning duel for the Goddess Fragment.</small></li>
    </ul></Panel>
    <Panel title="Find the right entry before choosing your next glass">
      <p>Start with <a href="/wiki/drinks">Drinks &amp; ABV</a> when the bottles are still visible. Compare the displayed values with the space left on your meter. If you want a card from a House Special, take the bottle yourself and survive to draw it. Darker or larger bottles are not a substitute for reading the number. Lucifabsinthe, Belphemead, and Asmoretto each start at 1, while Mammotreau, Satavodka, Leviavit, and Beelzebourbon each start at 5.</p>
      <p>Open <a href="/wiki/deceptions">Femme’s Deceptions</a> when she interrupts the duel. Double and Triple change the displayed strength. Brain Fog can push a card out of reach even if it would normally be ready. Last Call changes whether reaching her cap wins the round. If you are planning a move from an older example, use what the current rule says before copying its glass choice.</p>
      <p>Go to <a href="/wiki/souls">Souls, Unlocks &amp; Upgrades</a> when you are back at the bar with coins. A rank-I Sin Soul adds a bottle, and higher ranks strengthen its matching card. The Lost Souls upgrade Check, Double-Fist and Cool Off as a group. If you are working on the two-key door branches, check your Cursed Soul total before taking another one. Three is a condition for a specific ending.</p>
      <p>Check <a href="/wiki/progression">Levels, Keys &amp; 99 Showdowns</a> if the story seems stuck. Winning story matches opens mirror keys, while an increasing Player LEVEL changes your hand and candles. If you have the returned Silver and Golden Keys, the question changes from winning another ordinary round to choosing the correct door route or unlocking the Goddess Fragment.</p>
      <p>Use the <a href="/wiki/achievements">Steam achievements checklist</a> to distinguish something you have seen from something you have unlocked. A drink achievement usually requires choosing the actual bottle yourself. The hidden achievement for the third key asks you to win after using Pukey Kiss and collect the key. If spoilers matter to you, leave hidden names closed until you want the exact condition.</p>
    </Panel>
    <Panel title="Look up an item or rule from the screen you’re on">
      <h3>At the bottle shelf</h3>
      <p>When you have just been offered three drinks, check their strengths before the shuffle. The list tells you what values are possible while the turn order explains when the positions disappear. If you are at 9/14 with a 1, 5 and 9, you can survive on the 1. The 5 reaches the cap and the 9 goes over. This is the time to use Change if you would rather find a lineup with more than one safe glass. After accepting the lineup, use Check or a card that avoids the drink if you need more control.</p>
      <p>When two bottles show the same strength, look up what each bottle will draw. A base 1 can be Hellmouth or a House Special such as Asmoretto, Belphemead or Lucifabsinthe. The glasses may be interchangeable for the amount of intoxication while they have different rewards on the next draw. If you need Pukey Kiss, use the bottle entry and identify Asmoretto before taking the cup.</p>
      <h3>At the coin or soul prompt</h3>
      <p>Use the <a href="/wiki/progression#coins">coin sources and costs</a> if you need to decide whether to buy a soul now or keep money for a later rule Change. The first bottle Change on a turn is free. Buying new options and saving coins for a particular upgrade can be competing goals. Decide which one you would actually use in the next match. If you already know how to survive but keep missing Overkill, Greedy Soul I or Slothful Soul I opens a different finishing play.</p>
      <p>A rank-I Sin Soul makes the bottle eligible. A higher rank affects the strength of the matching card, so you still need the correct drink and enough intoxication. If the card is greyed out, first compare its requirement to the current meter, then check if Brain Fog is active. Use the <a href="/cards">card rank requirements</a> to compare with the normal values.</p>
      <h3>At the wall mirror, restroom, or Femme’s door</h3>
      <p>After your third win of the early story levels, the wall mirror in the bar leads to the story keys. After a loss with a candle, the restroom mirror serves a different purpose and is where you look for the Cursed Souls. These pickups change distinct conditions. A player with all three Cursed Souls still needs the two story keys to choose the corresponding two-key door route.</p>
      <p>Before starting Level 4, open the <a href="/wiki/progression#items">key item list</a> if you are unsure which item is missing. The Goddess Fragment requires a winning duel after activating Pukey Kiss and a pickup. A victory at the table can satisfy the duel condition while you still need to collect the key afterward. If you tried the two-key door and saw an ending, check the available choices at the stool after continuing.</p>
      <h3>At the last glass</h3>
      <p>The final Level 4 choices appear after three wins. Look up <a href="/endings#goddess-regained">Goddess Regained</a> when you intend to close Hell, or <a href="/endings#paradise-lost">Paradise Lost</a> when you want to keep toasting and enter the postgame. If you’re tracking Steam unlocks, verify those names against the achievement checklist. For example, the visible Cocytus achievement is the restroom visit, while I’m In is linked to the actual Cocytus ending.</p>
      <p>For the postgame, use the <a href="/wiki/progression#showdowns">99 Showdowns round limits and skip budget</a>. The number shown in the current matchup determines the finishing target. A skip can move you closer to the last round, but A Toast to Hell still needs the win at the end. If you are looking for a named achievement instead, Engagement Shot tracks entry to the mode unlocked by Paradise Lost.</p>
      <p>Use the <a href="/wiki/progression#femme-limits">story limit table</a> to compare Straight and Strong before you try to reproduce a finishing turn at a different difficulty. The same shot can win at one cap and fall short at the other.</p>
    </Panel>
    <Playbook/>
    <ItemList entries={entries}/>
  </PageFrame>;
}

export function WikiCategoryPage({ category }: {category:keyof typeof wikiCategoryTitles}) {
  const title=displayName(category);
  const visual=wikiVisuals[category];
  const entries=catalog[category].map(item=>{
    const soulImage=category==="souls"?soulImages[item.slug]:undefined;
    const artwork=category==="achievements" ? {src:`/images/wiki/achievements/${item.slug}.jpg`,size:256,alt:`${item.name} Steam achievement icon`}
      : category==="drinks" ? {src:`/images/wiki/drinks/${item.slug}.webp`,size:320,alt:`${item.name} in-game bottle`}
      : soulImage ? {src:`/images/wiki/souls/${soulImage}.webp`,size:256,alt:`${item.name} in-game menu icon`}
      : undefined;
    return {...item,category,artwork,hidden:category==="achievements"&&item.type==="Hidden",href:"#"+item.slug,related:item.related?.map(canonicalContentHref)};
  });
  return <PageFrame trail={[...wikiIndex,[title,"/wiki/"+category]]} title={wikiHeadings[category]} description={wikiIntroductions[category]}>
    {category==="progression"&&<SectionNav entries={[["Story limits","#femme-limits"],["Player levels","#player-levels"],["Key items","#items"],["Milestones","#milestones"],["99 Showdowns","#showdowns"]]}/>}
    {visual&&<Panel title={title+" in play"}><div className={contentStyles.feature}><GameplayShot shot={visual.shot}/><div><p>{visual.caption}</p><a href={visual.href}>{visual.label} →</a></div></div></Panel>}
    {category==="drinks"&&<SectionNav entries={[["All drinks","#drink-catalog"],["ABV comparison","#drink-strength"]]}/>}
    <Panel title={category==="deceptions"?"Drunken Goddess Reflux Deceptions by rule":category==="souls"?"Drunken Goddess Reflux Souls by type":category==="progression"?"Drunken Goddess Reflux Progression at a glance":title} id={category==="achievements"?"achievement-list":category==="drinks"?"drink-catalog":undefined}>
      {category==="deceptions"&&<><p>Femme proposes a Deception after every third glass she drinks. Later in the story, two can appear together. Look up the rule you see on the table, and check the coin cost in your match before you reroll.</p><p>The developer’s guide lists 15 rules. This page covers 17 entries across the four story levels and 99 Showdowns, including Inferno Seven and Blind Shuffle. Each entry’s level range shows where it is listed. Additional unlocks, exact triggers and costs may need a separate check.</p></>}
      {category==="drinks"&&<p>When comparing Drunken Goddess Reflux drinks, start with the space left on your meter. Drink a House Special yourself to get its card on the next draw. Astaquila has no fixed ABV. Check Femme’s meter after her <a href="/wiki/deceptions#astaquila">Astaquila Deception</a> halves it.</p>}
      {category==="achievements"&&<p>Several Drunken Goddess Reflux achievements share a location: the restroom, Femme’s room, or the final glass. Tick the achievement after its own condition is met. Use the spoiler switch when you’re ready to see the names and conditions for hidden achievements.</p>}
      <Collection entries={entries}/>
    </Panel>
    {category==="drinks"&&<Panel title="Drink strength at a glance" id="drink-strength"><DrinkStrengthChart/></Panel>}
    {category==="drinks"&&<DrinkNotes/>}
    {category==="achievements"&&<AchievementNotes/>}
    {category==="deceptions"&&<RuleNotes/>}
    <WikiDecisions category={category}/>
    {category==="souls"&&<Panel title="Soul upgrade paths" id="upgrades"><SoulTree souls={catalog.souls.filter(soul=>soul.type==="Sin soul"&&soul.slug.endsWith("-i"))}/></Panel>}
    {category==="achievements"&&<Panel title="Steam achievements and story completion" id="completion">
      <p>The Steam list contains 35 achievements. The story has 11 endings. A Toast to Hell has no dedicated Steam achievement. The hidden <strong>I’m In</strong> achievement follows the <a href="/endings#cocytus">Cocytus ending</a>. The public <strong>COCYTUS</strong> achievement tracks reaching the restroom after a loss with a candle.</p>
      <a href="/endings">Track the story endings →</a>
    </Panel>}
    {category==="progression"&&<>
      <Panel title="Femme’s intoxication limit by story round" id="femme-limits">
        <p><strong>Story Level</strong> follows the required matches and key decisions. <strong>Player LEVEL</strong> rises with intoxication earned and changes candles and starting cards.</p>
        <table className={contentStyles.table}><thead><tr><th>Story level</th><th>Straight · rounds 1–3</th><th>Strong · rounds 1–3</th></tr></thead><tbody>{storyLimits.map((limits,i)=><tr key={i}><th scope="row">{i+1}</th><td>{limits.join(" / ")}</td><td>{limits.map(limit=>limit*1.5).join(" / ")}</td></tr>)}</tbody></table>
        <p>Overkill needs at least ten above Femme’s limit while you survive. <a href="/guides/best-cards#overkill">See how to plan the finishing turn</a>.</p>
      </Panel>
      <Panel title="Player LEVEL bonuses" id="player-levels"><PlayerLevelTable/></Panel>
      {(["items","coins","showdowns"] as const).map(group=><Panel title={displayName(group)} id={group} key={group}>
        <dl className={group==="items"?contentStyles.keyItems:undefined}>{catalog[group].map(item=>{
          const artwork=group==="items" ? `/images/wiki/items/${item.slug}.webp` : undefined;
          return <div key={item.slug} id={item.slug}>
            <dt>{artwork&&<a href={artwork} className={contentStyles.keyItemArtwork}>
              <Image src={artwork} alt={`${item.name} in-game artwork`} width={320} height={320} unoptimized/>
            </a>}<strong>{item.name}</strong></dt>
            <dd>{item.description}</dd>
          </div>;
        })}</dl>
        {group==="showdowns"&&<><p>You can skip five rounds for 400 coins or ten for 800 coins. <a href="/endings#a-toast-to-hell">Read the A Toast to Hell route</a>.</p><ShowdownCurve/><ShowdownBudget/></>}
      </Panel>)}
      <ProgressionNotes/>
      <ProgressionReference/>
    </>}
    <Panel title="Back to the duel"><PageLinks entries={[{href:"/game-info/gameplay",name:"Duel rules and Overkill"},{href:"/guides/best-cards",name:"Card combinations"},{href:"/endings",name:"Ending routes"}]}/></Panel>
    <ItemList entries={entries.filter(entry=>!entry.hidden&&category!=="achievements").map(entry=>({...entry,href:wikiHref(category,entry.slug)}))}/>
  </PageFrame>;
}

export function CardsPage() {
  const entries=catalog.cards.map(card=>{
    const drinkHref=card.related?.find(href=>href.startsWith("/wiki/drinks/"));
    const drink=catalog.drinks.find(item=>drinkHref?.endsWith("/"+item.slug));
    const acquisition=drink&&{name:drink.name,href:wikiHref("drinks",drink.slug)};
    return {...card,category:"cards",href:wikiHref("cards",card.slug),hidden:false,acquisition,requirements:cardNotes[card.slug]?.ranks.map(([minimum])=>minimum),workedTurn:cardWorkedTurns.get(card.slug)};
  });
  return <PageFrame trail={cardsIndex} title="Drunken Goddess Reflux Cards" description="Compare all 12 Drunken Goddess Reflux cards, including ten you can play and two status effects. Check when each is available and what to pair it with.">
    <SectionNav entries={[["Card library","#card-library"],["Rank requirements","#card-requirements"]]}/>
    <Panel title="Find a card" id="card-library">
      <div className={layout.libraryIntro}>
        <div><GameplayShot shot="check-card"/></div>
        <div><p>If your card is greyed out, compare its required intoxication with your current meter. House Specials come from drinking the matching bottle. The two status cards change how much intoxication each glass adds.</p>
        <a href="/guides/best-cards#combo-matchups">Card combinations by matchup →</a></div>
      </div>
      <p>Search by card name or filter by type to update both the rank table and the cards below. Open a worked turn on any card for a base-rank example and the condition that can make it fail.</p>
      <Collection mode="cards" entries={entries}/>
    </Panel>
    <CardIndexNotes/>
    <CardRankNotes/>
    <Playbook/>
    <ItemList entries={entries}/>
  </PageFrame>;
}

export function CardPage({ entry }: {entry:WikiEntry}) {
  const current=wikiHref("cards",entry.slug);
  const cardNote=cardNotes[entry.slug];
  const scenario=tactics.find(tactic=>tactic.mode&&(tactic.mode==="check"
    ? entry.slug==="check"
    : tactic.cards.includes(entry.slug)));
  const related = (entry.related??[]).map(href=>{
    const slug=href.split(/[\/#]/).at(-1)!;
    const match=cardLinkNames.find(item=>item.slug===slug);
    return {href:canonicalContentHref(href),name:match?.name??slug.split("-").map(displayName).join(" ")};
  });
  if (entry.slug==="pukey-kiss") related.push({href:"/guides/goddess-fragment",name:"Get the Goddess Fragment"});
  if (entry.slug==="cool-off") related.push({href:"/endings#self-pollution",name:"Self-Pollution (spoilers)"});
  if (entry.slug==="doping") related.push({href:"/cards/demons-liver",name:"Demon’s Liver"});
  if (entry.slug==="heaven-or-hell") related.push({href:"/wiki/drinks#water",name:"Water"},{href:"/wiki/drinks#hellspirytus",name:"Hellspirytus"});
  if (!related.length) related.push(
    {href:"/cards",name:"Browse all cards"},
    {href:"/guides/best-cards",name:"Card combinations guide"},
  );
  const drink = related.find(({href})=>href.startsWith("/wiki/drinks#"));
  const soul = related.find(({href})=>href.startsWith("/wiki/souls#"));
  const isStatus = entry.type==="Status";
  const heading = entry.slug==="heaven-or-hell"||entry.slug==="bad-buzz" ? `${entry.name} card` : entry.name;
  return <PageFrame trail={[...cardsIndex,[entry.name,current]]} title={`${heading} in Drunken Goddess Reflux`} description={cardOpenings[entry.slug] ?? entry.description}>
    {cardNote&&<SectionNav entries={[[isStatus?"Status effect":"How to get it","#card-effect"],["Worked turn","#worked-turn"],["Effects by level","#card-levels"],["Card pairing","#card-pairing"]]}/>}
    <Panel id="card-effect" title={`${heading} ${isStatus?"status effect":"effect and unlock"}`}><div className={artworkStyles.detail}>
      <CardArtwork key={entry.slug} slug={entry.slug} name={entry.name}/>
      <div><p><strong>{entry.type}</strong></p>
      {entry.required!==undefined&&<p>Intoxication needed at Lv. 1 <strong>{entry.required}</strong></p>}
      {entry.condition&&<p>{entry.condition}</p>}
      {entry.type==="Basic"&&<p>This card appears in the basic draw pool. <a href="/wiki/souls#lost-soul-i">Lost Soul upgrades</a> unlock stronger versions of all three Basic cards.</p>}
      {entry.type==="House Special"&&drink&&soul&&<p><a href={soul.href}>{soul.name}</a> adds <a href={drink.href}>{drink.name}</a> to the bottle pool. Drink it yourself to draw this card in the next draw phase.</p>}
      {isStatus&&related[0]&&<p>Applied by <a href={related[0].href}>{related[0].name}</a>. The effect applies while the status is active in your hand.</p>}</div>
    </div></Panel>
    {cardNote&&<CardDetails slug={entry.slug} note={cardNote} isStatus={isStatus} scenarioId={scenario?.id}/>}
    <Panel title="What to look up next"><PageLinks entries={related}/></Panel>
  </PageFrame>;
}

export function EndingsPage() {
  const entries=collections.filter(entry=>entry.category==="endings");
  return <PageFrame trail={endingsIndex} title="All 11 Drunken Goddess Reflux Endings" description="Track all 11 Drunken Goddess Reflux endings and look up the next branch when you need it. The tracker hides ending names until you reveal them. Walkthroughs below contain spoilers.">
    <Panel title="Drunken Goddess Reflux Endings tracker"><Collection mode="endings" entries={entries}/><p>Your checkmarks are saved in this browser.</p></Panel>
    <Panel title="Choices to make before you advance" id="route-order">
      <ol className={layout.routeChoices}>
        <li><GameplayShot shot="stairs"/><div><h3>Losing a duel</h3><p>On a fresh save with no candles, your first loss can give you Perdition. For the restroom routes, wait until you have at least one candle left.</p></div></li>
        <li><GameplayShot shot="bar-mirror"/><div><h3>Opening the two-key door</h3><p>When Femme returns both keys in Level 3, try the door before collecting the third Cursed Soul if you want Riveder Le Stelle. With all three, that choice leads to Cocytus.</p></div></li>
        <li><GameplayShot shot="femme-table"/><div><h3>Unlocking Femme’s room</h3><p>Visit Femme’s room after a Level 3 Overkill. Look at the painting before you leave if you’re also going for Pandora’s Box.</p></div></li>
        <li><div className={layout.fragmentArt}><Image src="/images/wiki/items/goddess-fragment.webp" alt="Goddess Fragment key with a white rose, as shown in-game" width={320} height={320} unoptimized/></div><div><h3>Picking the final glass</h3><p>Pick up the Goddess Fragment before choosing to close Hell. The two Level 4 endings split at the final glass, and <strong>Keep Toasting</strong> opens 99 Showdowns in Hell.</p></div></li>
      </ol>
      <p>The game uses two kinds of level. Story Level decides which key, conversation, or set of duels is available. Player LEVEL affects your starting hand, candles, and limit. If you need the Golden Key and have already raised your player level, count wins in story Level 2, then check the wall mirror. The same three-win rule opens the Silver Soul in story Level 1. When both are in hand and you move on, Femme takes the keys for the Level 3 matches.</p>
      <p>Keep the two door routes separate from the third key route. The Cursed Souls influence what happens when you try to open the two-key door. They do not replace the Goddess Fragment. To get the fragment, win by Overkill from Level 3, enter Femme’s room, and look for Lustful Soul I. Once Asmoretto enters the bottle pool, drink it to get Pukey Kiss. Activate the card in a winning duel and collect the drop before choosing to close Hell.</p>
      <p>If you want both painting and room outcomes, do the first painting during a visit when you can still walk around the room. Inspect the restroom painting during a later visit after a loss, then check the painting beside the armor. For a loss route, read the candles before you start. A defeat without a candle can end the run before you get access to the restroom. The separate Darling Died route uses the stairs after a heavy loss.</p>
      <p>For the finale, use the same three Level 4 wins to reach the two named glasses. If you reached a different ending earlier at the two-key door, use Continue when it takes you back to the bar and read the available choices at the stool. The decision at the finale is about the glass, while entry to Level 4 is about possessing the fragment and choosing to swallow the pain of reality. The postgame opens from Paradise Lost and asks you to win the final showdown for A Toast to Hell.</p>
    </Panel>
    <SectionNav entries={[["Two-key door","#riveder-le-stelle"],["All three Cursed Souls","#cocytus"],["Goddess Fragment","/guides/goddess-fragment"],["Final glass","#goddess-regained"]]}/>
    <Panel title="Walkthroughs for all 11 endings">
      <div className={contentStyles.walkthroughs}>{endings.map(ending=>{
        const artwork=endingImages[ending.slug];
        return <details key={ending.slug}><summary><span>{ending.name}</span><small>{ending.type}</small></summary>
        <div id={ending.slug} className={layout.routeBody}>
        <div className={layout.routeSteps}><div><p>{ending.description}</p><ol>{ending.steps.map(step=><li key={step}>{step}</li>)}</ol>
        {(ending.slug==="goddess-regained"||ending.slug==="paradise-lost")&&<p>Still missing the third key? Follow the <a href="/guides/goddess-fragment">Goddess Fragment walkthrough</a> before advancing.</p>}
        </div><aside className={layout.routeCheck}><h3>Check the trigger in your save</h3><p>{endingChecks[ending.slug]}</p></aside></div>
        {artwork&&<EndingArtwork name={ending.name} artwork={artwork}/>}</div>
      </details>;
      })}</div>
    </Panel>
    <Panel title="Plan your next run"><PageLinks entries={[...routeLinks,{href:"/wiki/achievements",name:"Steam Achievements"}]}/></Panel>
    <Panel title="Which Steam achievement goes with Cocytus?"><p>The Cocytus <em>ending</em> unlocks <strong>I’m In</strong>. The Steam achievement named <strong>Cocytus</strong> unlocks when you first reach the restroom after a loss. <a href="/wiki/achievements#completion">Open the achievement checklist</a>.</p></Panel>
    <ItemList entries={entries}/>
  </PageFrame>;
}

export function GuidesPage() {
  return <PageFrame trail={guidesIndex} title="Drunken Goddess Reflux Guides" description="These Drunken Goddess Reflux guides cover two decisions: how to win a difficult pour with the cards you have, and how to get the Goddess Fragment.">
    <Panel title="Choose between the Drunken Goddess Reflux Guides"><PageLinks entries={guideList}/></Panel>
    <Panel title="Which guide answers what went wrong?">
      <h3>A good single shot turned into a loss</h3>
      <p>Start with the card combinations guide if the immediate question is whether a play is safe. Write down both current meters, the two caps, and the three glass values before shuffling. At 10/14 with values 1, 5 and 9, only the 1 fits. Check can reveal one glass. If it identifies the 9, you still have to find the 1 among two cups. The guide includes a practice turn where you can compare that pick with Breakthrough skipping your own drink.</p>
      <h3>You won the duel but the room stayed closed</h3>
      <p>In the story, a regular win and an Overkill have different uses. A win gets you through a required matchup. From story Level 3, the room route needs a finish at least ten above Femme’s cap while you stay below yours. If Femme is at 26/30, a 5 wins, and a successful Bell with the 5 and 9 hits 40. Use the card guide to check the finish, then the <a href="/guides/goddess-fragment">Goddess Fragment walkthrough</a> to find the room behind the bar.</p>
      <h3>You already have two keys and want the third</h3>
      <p>The Goddess Fragment walkthrough starts from the room visit and continues through Lustful Soul I, Asmoretto, and Pukey Kiss. Its last section explains how to use the item at the story decision. If your third-key issue is drawing the card, check the drink and soul. If the card is already in your hand and greyed out, check your current meter against the relative threshold. If you have a result screen after the win, look for the physical pickup before assuming it went to your inventory.</p>
      <h3>You are looking for a branch or a single number</h3>
      <p>Go to the <a href="/endings">11 ending routes</a> when you already know what ending you want. Use the <a href="/cards">card requirement table</a> for a specific rank and the <a href="/wiki/drinks">bottle ABV list</a> for a specific drink. The guides explain how to put those pieces together at the table. Looking up the specific requirement first can save a long replay when one unavailable card or missing item is the only reason the route did not work.</p>
    </Panel>
    <Panel title="Choose a guide by your next objective">
      <h3>Survive a hand with no safe unmodified drink</h3>
      <p>Work through the card guide’s first scenario when none of the drinks fits your current gap. At 15/19, a 5, 5, and 9 all reach your cap. If you have not locked in, try another lineup. If you are in the card phase, Breakthrough can skip your drink. Cool Off changes both the current total and cap. The base effect would take 15/19 to 7/16, making a 5 possible but a 9 still reach the new cap. Those cards give you different routes, so choose based on the bottles left and Femme’s meter.</p>
      <h3>Take a particular bottle before the duel ends</h3>
      <p>If the goal is a House Special itself, put the bottle draw ahead of the finish for that turn. Asmoretto is a 1 at base and only its own glass gives you Pukey Kiss. At 20/25 it is safe and brings you up to the base kiss requirement. If Femme has less than two points of breathing room, leaving a pair of strong shots behind could finish the match before you get another opportunity to use the card. Plan around both meters and the next draw.</p>
      <p>The same timing matters before you have the Lustful Soul. A Mammotreau or Belphemead can draw a card for the Overkill turn. Take the bottle while your meter can absorb its current value, then check the rank requirement before deciding that the new card will solve the next lineup. A five-point special needs more space than Belphemead’s base one-point shot.</p>
      <h3>Get the room unlock and the third key in separate steps</h3>
      <p>The room visit needs an Overkill in story Level 3 or later. The outgoing damage target for that duel is Femme’s cap plus ten. The winning Pukey Kiss duel is a later step after opening Asmoretto. A normal win is enough for the Goddess Fragment if you played the card during the match. If you are trying to replicate an Overkill sequence for every part of the route, you are holding later turns to a condition that you no longer need.</p>
      <p>In the card guide, choose the Bell or Blessing example if you need the room. In the Goddess Fragment guide, start from Lustful Soul I if you have already visited. A hidden key can remain missing even with a recorded win. Check whether you picked up the physical item after the result instead of immediately returning to the stool. The key is a separate step from playing Pukey Kiss for its visible achievement.</p>
      <h3>Check that your result matches the rule you accepted</h3>
      <p>The practice examples use known glass positions so you can see the effect of the card choice. Your game may start with a shuffled lineup or a rule change. Use <a href="/wiki/deceptions">Femme’s active Deceptions</a> to see what the current rule does before borrowing the numbers from an example. A hand that would normally meet a card’s requirement can fall short under Brain Fog. When Last Call is active, a regular finish can reset Femme below her cap instead of winning. The guide’s example is a way to learn the arithmetic so you can rerun it with the displayed values.</p>
      <h3>Compare the same turn with and without the card</h3>
      <p>In the <a href="/guides/best-cards#practice">Card Lab</a>, start from a scenario that matches the card you want to learn, then change one meter or one glass at a time. Leave the glass positions the same while you compare the effect. At Femme 19/28, a normal 9 finishes her. If you spend Double-Fist to guarantee she takes it, verify that your two choices still fit. Increasing your starting intoxication by four in that scenario takes the six-point pair from safe at 10/20 to a draw at 14/20.</p>
      <p>If you are practising a Pukey Kiss turn, try the positive shot in the worked example and compare the normal selection with the redirected shot. You can also load the recorded turn where Femme picks Water. The player choosing Water with the card active is still unverified and the lab leaves that case open. Use a known positive shot for a route that depends on the redirected total.</p>
      <p>Keep the next route in view when you finish. Hold the third key before the Close Hell choice if you want Level 4. If you are following the two-key ending branch, check the Cursed Soul set instead. Once the goal is a particular ending, the <a href="/endings">ending tracker and walkthroughs</a> show the choices and let you keep your own checklist.</p>
    </Panel>
    <ItemList entries={guideList}/>
  </PageFrame>;
}

export function GuidePage({ guide }: {guide: Guide}) {
  const path="/guides/"+guide.slug;
  const anchors: Record<string,string> = {"How to get an Overkill":"overkill"};
  const sectionId = (heading: string, index: number) => anchors[heading] ?? "step-"+(index+1);
  const cardGuide=guide.slug==="best-cards";
  return <PageFrame trail={[...guidesIndex,[guide.name,path]]} title={cardGuide?"Drunken Goddess Reflux Best Cards & Drinking Combinations":guide.name} description={cardGuide?"Use this Drunken Goddess Reflux best cards guide to plan the turn in front of you: take a safe glass, force a finish, or win by Overkill to unlock Femme’s room.":`${guide.name} in Drunken Goddess Reflux. ${guide.description}`}>
    <div className={contentStyles.articleLayout}>
      <aside className={contentStyles.articleAside}><Panel title="On this page">
        <p className={contentStyles.articleMeta}>By the <a href="/legal/about-us">{publisher.name}</a></p>
        <nav aria-label="Guide sections"><ul>{guide.sections.map(([heading],i)=><li key={heading}><a href={"#"+sectionId(heading,i)}>{heading}</a></li>)}{cardGuide&&<><li><a href="#combinations">Card combinations</a></li><li><a href="#combo-matchups">Matchups and worked turns</a></li><li><a href="#practice">Try a worked turn</a></li></>}</ul></nav>
      </Panel></aside>
      <article className={contentStyles.articleBody}>
        {cardGuide?<Panel title="Best Cards & Drinking Combinations for this turn"><ul>
          <li><a href="#recover-room">Survive with Cool Off and Check</a> if your meter is too close to the limit. Recheck the new limit before picking.</li>
          <li><a href="#feed-the-strongest">Leave a known strong glass with Check and Double-Fist</a> when the other two together are safe for you.</li>
          <li><a href="#two-glass-finish">Try for Overkill with Bell of Confusion</a> when both leftover glasses add up to enough. At Lv. 1, Bell can fail, so plan for Femme drinking only one.</li>
        </ul></Panel>:<Panel title="How to get the Goddess Fragment: third-key checklist"><ol><li>Win by Overkill in story Level 3 and complete the first One Night visit.</li><li>Find Lustful Soul I, then drink Asmoretto to draw Pukey Kiss.</li><li>Play Pukey Kiss, win that duel, and click the Goddess Fragment to pick it up.</li></ol></Panel>}
        <div className={editorial.articleCover}><GameplayShot shot={guideShots[guide.slug]}/></div>
        {!cardGuide&&<Panel title="Soul, drink and card"><ul className={editorial.routeStrip}>
          <li><Image src="/images/wiki/souls/lustful-soul.webp" width={256} height={256} alt="Lustful Soul menu sprite" unoptimized/><a href="/wiki/souls#lustful-soul-i">Lustful Soul I</a><small>Adds Asmoretto to the bottle pool</small></li>
          <li><Image src="/images/wiki/drinks/asmoretto.webp" width={320} height={320} alt="Asmoretto bottle" unoptimized/><a href="/wiki/drinks#asmoretto">Asmoretto</a><small>Drink to draw the card</small></li>
          <li><Image src="/images/cards/thumbs/pukey-kiss.webp" width={226} height={400} alt="Pukey Kiss Lv. 1 card" unoptimized/><a href="/cards/pukey-kiss">Pukey Kiss</a><small>Use it in a winning duel</small></li>
        </ul></Panel>}
        {guide.sections.map(([heading,body],i)=><Panel title={heading} id={sectionId(heading,i)} key={heading}>
          <p>{body}</p>
          {cardGuide&&heading==="Put setup before selection"&&<figure className={editorial.guideFigure}><figcaption><a href="/cards/double-fist">Double-Fist</a> starts the pick immediately. Reveal or boost the glass you want to leave for Femme before committing.</figcaption><Image src="/images/cards/thumbs/double-fist.webp" width={226} height={400} alt="Double-Fist Lv. 1 card" unoptimized/></figure>}
          {!cardGuide&&heading==="Check your route before the finale"&&<figure className={editorial.guideFigure}><figcaption>The Goddess Fragment appears as a white rose on the third key. <a href="/wiki/progression#goddess-fragment">View the item in the Wiki</a>.</figcaption><Image src="/images/wiki/items/goddess-fragment.webp" width={320} height={320} alt="Goddess Fragment pickup artwork" unoptimized/></figure>}
        </Panel>)}
        {cardGuide&&<><ComboGuide/><ComboScenarios/><Panel title="Try a worked turn" id="practice"><CardPractice/><p>To practice without relying on a guessed shuffle, enter the three actual glass values and compare all the rows that match the outcome you need. The lab separates a normal finish from an Overkill.</p></Panel></>}
        {!cardGuide&&<Panel title="Troubleshoot the Goddess Fragment route">
          <h3>The room door is still closed</h3>
          <p>Look at the match that just finished. The room route needs a Level 3 or later Overkill. A regular win moves the story win count but cannot substitute for that result. At 72/78, Femme needs only 6 more to lose but 16 more for Overkill. If a single normal 9 finishes her at 81, that is three above the cap. Prepare a stronger shot or a clean two-glass play and keep your own total below its limit. A simultaneous cap produces a draw.</p>
          <p>In the exploration phase, go to the room behind the bar instead of sitting down to begin another duel immediately. The room route starts with one visit. If you also want Pandora’s Box, inspect her painting while you are able to explore the room. The later paintings are in the restroom and beside the armor. You can work on the third key even if you do not pursue the painting route.</p>
          <h3>The bottle appears but the card did not</h3>
          <p>Swallow Lustful Soul I before looking for Asmoretto, and budget 50 coins for the soul. The free Change offers another bottle set before you begin paying to reroll. When the right bottle appears, read the other bottles and your gap. At 20/25 a base 1 is safe. At 24/25 the same 1 reaches the cap, so drawing Pukey Kiss next turn is not a useful plan unless an active effect gives you additional room.</p>
          <p>Asmoretto shares its ordinary one-point value with several bottles. If another 1 is in the lineup, use the reveal to identify the bottle rather than just a safe value. Femme picking Asmoretto does not put the card in your hand. Check the next draw after the glass you took, and repeat the drink setup if the visible bottle in your shot was a different one.</p>
          <h3>The card is in hand and still greyed out</h3>
          <p>Compare your gap with the current rank’s requirement. At a 25 cap, the base card starts at 21. Moving from 20 to 21 can open the next play. You still lose if a regular drink puts you at 25 before you activate the kiss. Higher ranks allow a stronger next hand, but their requirements move closer to the cap. If a rule changes the shown requirement, follow that number rather than the baseline example.</p>
          <p>Prepare with Check or a glass-changing card while you still can. Pukey Kiss takes you directly to selection. If the three glasses reveal one strong drink, plan to pick it yourself so the card transfers the positive gain. In the example with your meter at 21/25 and Femme at 35/39, add the redirected 9 and her own glass to her starting 35. Either a remaining 1 or 5 is enough for a win. At base rank the next hand is empty if the duel goes on, so check whether you actually need to wait for a better lineup.</p>
          <h3>The duel ended but the third key is missing</h3>
          <p>Confirm that you played Pukey Kiss in that winning match. Drawing it and keeping it in hand does not meet the condition. If you used it earlier in the match, you can still finish on a later turn. Then look for the fragment before advancing. It is the physical third item, separate from the Steam achievement for card activation and the two keys Femme returns.</p>
          <p>At the stool, Close Hell with the fragment leads to a decision about the pain of reality. Choose to swallow it to enter Level 4. The final glass arrives after three further story wins. The named glass to close Hell leads to Goddess Regained, while keeping the toast going leads to Paradise Lost. The <a href="/endings">ending walkthroughs</a> show how those last choices differ from the earlier two-key door.</p>
          <p>If you want both ending branches at the door, record the Cursed Souls separately from the three story items. Riveder Le Stelle uses the two returned keys without the complete Cursed Soul set. Cocytus uses the two keys with all three. The Goddess Fragment is the route into Level 4, so it cannot fill a missing Cursed Soul for the door. Check your route before swallowing another offered soul if you still want the branch with an incomplete set.</p>
        </Panel>}
      </article>
    </div>
    <Panel title="Next steps"><PageLinks entries={guide.links.map(href=>({href,name:guides.find(record=>href==="/guides/"+record.slug)?.name??endings.find(e=>href==="/endings#"+e.slug)?.name??href.split(/[\/#]/).filter(Boolean).at(-1)!.split("-").map(displayName).join(" ")}))}/></Panel>
    <JsonLd value={{"@type":"Article",headline:guide.name,description:guide.description,datePublished:"2026-12-09",dateModified:modifiedDate(path),mainEntityOfPage:siteUrl+path,image:siteUrl+shotUrl(guideShots[guide.slug]),author:publisher,publisher,inLanguage:"en"}}/>
  </PageFrame>;
}

