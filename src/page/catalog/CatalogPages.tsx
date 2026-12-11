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

function ItemList({ entries }: { entries: {name:string;href:string}[] }) {
  return <JsonLd value={{"@type":"ItemList",itemListElement:entries.map(({name,href},index)=>({"@type":"ListItem",position:index+1,name,...(siteUrl?{url:siteUrl+href}:{})}))}}/>;
}

export function WikiPage() {
  const entries = wikiKeys.map(key=>({href:"/wiki/"+key,name:displayName(key),description:wikiCategories[key],image:wikiVisuals[key]&&shotUrl(wikiVisuals[key].shot)}));
  return <PageFrame trail={wikiIndex} title="Drunken Goddess Reflux Wiki" description="Look up drinks, souls and rules of Pandemonium, plus progression milestones, achievements and ending items.">
    <Panel title="Find drinks, upgrades and unlocks"><div className={contentStyles.wikiIndex}><PageLinks entries={entries}/></div><p>Stuck at the door? Check <a href="/wiki/progression#items">where to get the Silver Key, Golden Key and Goddess Fragment</a>. If you already have a card in hand, <a href="/cards">look up its effect and requirements</a>.</p></Panel>
    <Panel title="From a soul to a card"><ul className={editorial.routeStrip}>
      <li><Image src="/images/wiki/souls/lustful-soul.webp" width={256} height={256} alt="" unoptimized/><a href="/wiki/souls#lustful-soul-i">Lustful Soul I</a><small>Introduces Asmoretto to the bottle pool.</small></li>
      <li><Image src="/images/wiki/drinks/asmoretto.webp" width={320} height={320} alt="" unoptimized/><a href="/wiki/drinks#asmoretto">Asmoretto</a><small>Drink it to draw Pukey Kiss.</small></li>
      <li><Image src="/images/cards/thumbs/pukey-kiss.webp" width={226} height={400} alt="" unoptimized/><a href="/cards/pukey-kiss">Pukey Kiss</a><small>Play it in a winning duel for the Goddess Fragment.</small></li>
    </ul></Panel>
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
  return <PageFrame trail={[...wikiIndex,[title,"/wiki/"+category]]} title={wikiCategoryTitles[category]} description={wikiCategories[category]}>
    {category==="progression"&&<SectionNav entries={[["Story limits","#femme-limits"],["Player levels","#player-levels"],["Key items","#items"],["99 Showdowns","#showdowns"]]}/>}
    {visual&&<Panel title={title+" in play"}><div className={contentStyles.feature}><GameplayShot shot={visual.shot}/><div><p>{visual.caption}</p><a href={visual.href}>{visual.label} →</a></div></div></Panel>}
    {category==="drinks"&&<SectionNav entries={[["All drinks","#drink-catalog"],["ABV comparison","#drink-strength"]]}/>}
    <Panel title={title} id={category==="achievements"?"achievement-list":category==="drinks"?"drink-catalog":undefined}>
      {category==="deceptions"&&<><p>Femme proposes a Deception after every third glass she drinks. Later in the story, two can appear together. Look up the rule you see on the table, and check the coin cost in your match before you reroll.</p><p>The developer’s guide lists 15 rules. This page covers 17 entries across the four story levels and 99 Showdowns, including Inferno Seven and Blind Shuffle. Each entry’s level range shows where it is listed. Additional unlocks, exact triggers and costs may need a separate check.</p></>}
      {category==="drinks"&&<p>Check the ABV against the space left on your meter. Drink a House Special yourself to get its card on the next draw. Astaquila has no fixed ABV. Check Femme’s meter after her <a href="/wiki/deceptions#astaquila">Astaquila Deception</a> halves it.</p>}
      {category==="achievements"&&<p>Tick each Steam achievement as you unlock it. Use the spoiler switch when you’re ready to see the names and conditions for hidden achievements.</p>}
      <Collection entries={entries}/>
    </Panel>
    {category==="drinks"&&<Panel title="Drink strength at a glance" id="drink-strength"><DrinkStrengthChart/></Panel>}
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
    return {...card,category:"cards",href:wikiHref("cards",card.slug),hidden:false,acquisition};
  });
  return <PageFrame trail={cardsIndex} title="Drunken Goddess Reflux Cards" description="Look up the ten cards you can play and the two status cards that change how much intoxication you gain. Open a card to compare its requirements and effects by level.">
    <Panel title="Find a card"><p>If your card is greyed out, compare its required intoxication with your current meter. House Specials come from drinking the matching bottle. The two status cards change how much intoxication each glass adds.</p><Collection mode="cards" entries={entries}/></Panel>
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
  return <PageFrame trail={[...cardsIndex,[entry.name,current]]} title={entry.name} description={entry.description}>
    {cardNote&&<SectionNav entries={[[isStatus?"Status effect":"How to get it","#card-effect"],["Worked turn","#worked-turn"],["Effects by level","#card-levels"],["Card pairing","#card-pairing"]]}/>}
    <Panel id="card-effect" title={isStatus?"Status effect":"Base effect and unlock"}><div className={artworkStyles.detail}>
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
  return <PageFrame trail={endingsIndex} title="All 11 Drunken Goddess Reflux Endings" description="Mark the endings you’ve seen and look up the next branch when you need it. The tracker hides ending names until you reveal them. Walkthroughs below contain spoilers.">
    <Panel title="Ending tracker"><Collection mode="endings" entries={entries}/><p>Your checkmarks are saved in this browser.</p></Panel>
    <Panel title="Choices to make before you advance" id="route-order">
      <ol><li>On a fresh save with no candles, your first loss can give you Perdition. For the restroom routes, wait until you have at least one candle left.</li><li>When Femme returns both keys in Level 3, try the door before collecting the third Cursed Soul if you want Riveder Le Stelle. With all three, that choice leads to Cocytus.</li><li>Visit Femme’s room after a Level 3 Overkill. Look at the painting before you leave if you’re also going for Pandora’s Box.</li><li>Pick up the Goddess Fragment before choosing to close Hell. The two Level 4 endings split at the final glass, and <strong>Keep Toasting</strong> opens 99 Showdowns in Hell.</li></ol>
    </Panel>
    <SectionNav entries={[["Two-key door","#riveder-le-stelle"],["All three Cursed Souls","#cocytus"],["Goddess Fragment","/guides/goddess-fragment"],["Final glass","#goddess-regained"]]}/>
    <Panel title="Walkthroughs for all 11 endings">
      <div className={contentStyles.walkthroughs}>{endings.map(ending=>{
        const artwork=endingImages[ending.slug];
        return <details key={ending.slug}><summary><span>{ending.name}</span><small>{ending.type}</small></summary>
        <div id={ending.slug}><p>{ending.description}</p><ol>{ending.steps.map(step=><li key={step}>{step}</li>)}</ol>
        {(ending.slug==="goddess-regained"||ending.slug==="paradise-lost")&&<p>Still missing the third key? Follow the <a href="/guides/goddess-fragment">Goddess Fragment walkthrough</a> before advancing.</p>}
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
  return <PageFrame trail={guidesIndex} title="Drunken Goddess Reflux Guides" description="Build a winning card combination or follow the Goddess Fragment route from the first Overkill to the third key.">
    <Panel title="Pick a guide"><PageLinks entries={guideList}/></Panel>
    <ItemList entries={guideList}/>
  </PageFrame>;
}

export function GuidePage({ guide }: {guide: Guide}) {
  const path="/guides/"+guide.slug;
  const anchors: Record<string,string> = {"How to get an Overkill":"overkill"};
  const sectionId = (heading: string, index: number) => anchors[heading] ?? "step-"+(index+1);
  const cardGuide=guide.slug==="best-cards";
  return <PageFrame trail={[...guidesIndex,[guide.name,path]]} title={guide.name} description={guide.description}>
    <div className={contentStyles.articleLayout}>
      <aside className={contentStyles.articleAside}><Panel title="On this page">
        <p className={contentStyles.articleMeta}>By the <a href="/legal/about-us">{publisher.name}</a></p>
        <nav aria-label="Guide sections"><ul>{guide.sections.map(([heading],i)=><li key={heading}><a href={"#"+sectionId(heading,i)}>{heading}</a></li>)}{cardGuide&&<><li><a href="#combinations">Card combinations</a></li><li><a href="#practice">Try a worked turn</a></li></>}</ul></nav>
      </Panel></aside>
      <article className={contentStyles.articleBody}>
        {cardGuide?<Panel title="Pick a combo for this turn"><ul>
          <li><a href="#recover-room">Survive with Cool Off and Check</a> if your meter is too close to the limit. Recheck the new limit before picking.</li>
          <li><a href="#feed-the-strongest">Leave a known strong glass with Check and Double-Fist</a> when the other two together are safe for you.</li>
          <li><a href="#two-glass-finish">Try for Overkill with Bell of Confusion</a> when both leftover glasses add up to enough. At Lv. 1, Bell can fail, so plan for Femme drinking only one.</li>
        </ul></Panel>:<Panel title="The third-key route at a glance"><ol><li>Win by Overkill in story Level 3 and complete the first One Night visit.</li><li>Find Lustful Soul I, then drink Asmoretto to draw Pukey Kiss.</li><li>Play Pukey Kiss, win that duel, and click the Goddess Fragment to pick it up.</li></ol></Panel>}
        <div className={editorial.articleCover}><GameplayShot shot={guideShots[guide.slug]}/></div>
        {!cardGuide&&<Panel title="Soul, drink and card"><ul className={editorial.routeStrip}>
          <li><Image src="/images/wiki/souls/lustful-soul.webp" width={256} height={256} alt="Lustful Soul menu sprite" unoptimized/><a href="/wiki/souls#lustful-soul-i">Lustful Soul I</a><small>Adds Asmoretto to the bottle pool</small></li>
          <li><Image src="/images/wiki/drinks/asmoretto.webp" width={320} height={320} alt="Asmoretto bottle" unoptimized/><a href="/wiki/drinks#asmoretto">Asmoretto</a><small>Drink to draw the card</small></li>
          <li><Image src="/images/cards/thumbs/pukey-kiss.webp" width={226} height={400} alt="Pukey Kiss Lv. 1 card" unoptimized/><a href="/cards/pukey-kiss">Pukey Kiss</a><small>Use it in a winning duel</small></li>
        </ul></Panel>}
        {guide.sections.map(([heading,body],i)=><Panel title={heading} id={sectionId(heading,i)} key={heading}>
          <p>{body}</p>
          {cardGuide&&heading==="Put setup before selection"&&<figure className={editorial.guideFigure}><figcaption><a href="/cards/double-fist">Double-Fist</a> starts the pick immediately. Reveal or boost the glass you want to leave for Femme before committing.</figcaption><Image src="/images/cards/thumbs/double-fist.webp" width={226} height={400} alt="Double-Fist Lv. 1 card" unoptimized/></figure>}
          {cardGuide&&heading==="Adapt to the active Deception"&&<GameplayShot shot="triple-rule"/>}
          {!cardGuide&&heading==="Check your route before the finale"&&<figure className={editorial.guideFigure}><figcaption>The Goddess Fragment appears as a white rose on the third key. <a href="/wiki/progression#goddess-fragment">View the item in the Wiki</a>.</figcaption><Image src="/images/wiki/items/goddess-fragment.webp" width={320} height={320} alt="Goddess Fragment pickup artwork" unoptimized/></figure>}
        </Panel>)}
        {cardGuide&&<><ComboGuide/><Panel title="Try a worked turn" id="practice"><CardPractice/></Panel></>}
      </article>
    </div>
    <Panel title="Next steps"><PageLinks entries={guide.links.map(href=>({href,name:guides.find(record=>href==="/guides/"+record.slug)?.name??endings.find(e=>href==="/endings#"+e.slug)?.name??href.split(/[\/#]/).filter(Boolean).at(-1)!.split("-").map(displayName).join(" ")}))}/></Panel>
    <JsonLd value={{"@type":"Article",headline:guide.name,description:guide.description,datePublished:"2026-12-09",dateModified:modifiedDate(path),mainEntityOfPage:siteUrl+path,image:siteUrl+shotUrl(guideShots[guide.slug]),author:publisher,publisher,inLanguage:"en"}}/>
  </PageFrame>;
}

