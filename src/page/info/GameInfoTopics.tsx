import { ArrowUpRight } from "lucide-react";
import { Faq, PageFrame, PageLinks, Panel, SectionNav } from "@/components/content/Content";
import GameplayShot from "@/components/content/GameplayShot";
import { links, usSteamPrices } from "@/config/site";
import { TurnRules } from "@/page/catalog/StrategyContent";
import ExplorationNotes from "@/page/catalog/ExplorationNotes";
import content from "@/style/content.module.css";
import s from "@/style/page/editorial.module.css";

const editions = [
  {name:"Base Game", price:usSteamPrices.base, description:"The full single-player game, all 11 endings and the unlockable 99 Showdowns in Hell mode.", href:links.steam},
  {name:"Soundtrack", price:usSteamPrices.soundtrack, description:"Listen to DEMON’S SHOT and the music that plays in Pandemonium. Steam sells the soundtrack separately from the game.", href:links.soundtrack},
  {name:"Digital Artworks", price:usSteamPrices.artworks, description:"A 66-page digital artbook with additional illustrations and GIF animations. The DLC requires the base game.", href:links.artworks},
  {name:"Special Darling Edition", price:usSteamPrices.bundle, description:`Get the game, soundtrack and Digital Artworks together. At the listed US prices, buying them separately totals ${usSteamPrices.separately}.`, href:links.bundle},
];

export function PricePage() {
  return <PageFrame title="Drunken Goddess Reflux Price, DLC & Special Darling Edition" description={`The base game was ${usSteamPrices.base} USD on Steam on ${usSteamPrices.checked}. It includes all 11 endings. The Special Darling Edition adds the soundtrack and Digital Artworks.`} trail={[["Game Info","/game-info"],["Price, DLC & Special","/game-info/price"]]}>
    <SectionNav entries={[["Steam prices","#prices"],["Digital extras","#digital-extras"],["Price FAQ","#price-faq"]]}/>
    <Panel title="Steam prices and editions" id="prices">
      <p>US Steam prices checked {usSteamPrices.checked}. Steam shows the checkout price for your account’s region.</p>
      <div className={s.editions}>{editions.map(edition=><article key={edition.name}>
        <h3>{edition.name}</h3><strong>{edition.price} <small>USD</small></strong><p>{edition.description}</p>
        <a href={edition.href}>View {edition.name} on Steam <ArrowUpRight size={16} aria-hidden="true"/></a>
      </article>)}</div>
    </Panel>
    <Panel title="Where to find the digital extras" id="digital-extras"><div className={content.feature}>
      <GameplayShot shot="femme-leaning"/>
      <div><h3>Digital Artworks files</h3><p>In Steam, open the game’s Properties and check the DLC tab. Once the pack is installed, choose Manage → Browse local files and open the Digital Artworks folder for the PDF, images and GIFs.</p>
      <h3>Soundtrack and theme song</h3><p>The soundtrack has its own Steam listing. For the theme song credits and official video, see <a href="/media/song">DEMON’S SHOT</a>.</p></div>
    </div></Panel>
    <Panel title="Price and DLC FAQ" id="price-faq"><Faq questions={[
      ["Is Drunken Goddess Reflux free?","Steam sells the base game as a paid title. The announced public demo was cancelled and replaced with a closed playtest."],
      ["What does the Special Darling Edition include?","The Steam bundle includes the full game, the separate soundtrack and Digital Artworks."],
      ["Do I need the artbook or soundtrack to unlock endings?","The base game includes all 11 endings. The add-ons contain music and art files."],
    ]}/></Panel>
  </PageFrame>;
}

export function GameplayPage() {
  return <PageFrame title="How to Play Drunken Goddess Reflux" description="Check the bottles, Lock In or Change, play any setup cards, then pick your glass. You win if Femme reaches her limit and you stay below yours." trail={[["Game Info","/game-info"],["Gameplay","/game-info/gameplay"]]}>
    <SectionNav entries={[["Turn order","#turn-order"],["Win, draw & Overkill","#beat-femme"],["Cards & Deceptions","#rules"],["Exploration","#exploration"]]}/>
    <Panel title="The drinking duel"><div className={content.feature}><GameplayShot shot="challenge-bonus"/>
      <div><p>You see the three drinks before they’re shuffled. That’s when you decide whether you can live with the set. Once you hit <strong>Lock In</strong>, the glass positions are hidden.</p><p>You normally pick one glass and <a href="/femme-soule">Femme Soule</a> takes one of the other two. You each have a separate limit. A safe glass for her can still make you lose.</p></div>
    </div></Panel>
    <TurnRules/>
    <Panel title="Win, draw and Overkill" id="beat-femme">
      <div className={s.outcomes}>
        <article><h3>Win</h3><p>Femme reaches her limit and you stay below yours.</p></article>
        <article><h3>Lose</h3><p>You reach your limit and Femme stays below hers. A candle lets the run continue from the restroom.</p></article>
        <article><h3>Draw</h3><p>Both sides reach their limits on the same turn. You retry the match.</p></article>
        <article><h3>Overkill</h3><p>Femme finishes at least ten above her limit while you survive. Some story routes require this finish.</p></article>
      </div>
      <p>For example, Femme at 29/36 needs 7 to lose or 17 for Overkill. If your own meter is 12/16, a 4 already reaches your cap. <a href="/guides/best-cards#overkill">See worked Overkill strategies</a>.</p>
    </Panel>
    <Panel title="Cards and Femme’s Deceptions" id="rules"><div className={content.feature}>
      <GameplayShot shot="triple-rule"/>
      <div><p>Compare your current meter to the intoxication requirement on the card. You can play more than one per turn, but Double-Fist and Bell of Confusion start the pick immediately. Play Check or a glass modifier first.</p><p>Count the glasses Femme drinks. After every third one, watch for a new Deception before you Lock In again. With Triple active, a 1 ABV glass counts as 3. If a rule leaves you with no safe line, you can spend coins to change the rule itself.</p><a href="/wiki/deceptions">Check what each Deception changes →</a></div>
    </div></Panel>
    <Panel title="Exploration and progression" id="exploration"><div className={content.feature}>
      <GameplayShot shot="bar-mirror"/>
      <div><p>After the third win in story Level 1 or 2, check the mirror behind the bar for a story key before sitting down again. After a loss with a candle left, check the restroom mirror instead. If you’re trying to draw a particular card, look up the soul that adds its House Special to the bottle pool. You get the card by drinking that bottle yourself.</p><p>Your player LEVEL unlocks perks such as more candles and a bigger opening hand. Player LEVEL and coins carry over after Game Over. Story progress depends on wins and key choices.</p><a href="/wiki/progression">Look up player levels and story keys →</a></div>
    </div></Panel>
    <Panel title="How to reach the restroom" id="restroom-after-a-loss"><p>Lose a showdown while you still have a candle to spend. Reach your limit while Femme stays below hers, then continue to wake up in the restroom. That visit unlocks the <strong>Cocytus</strong> Steam achievement. Opening the two-key door with all three Cursed Souls is the separate <a href="/endings#cocytus">Cocytus ending</a>, which unlocks <strong>I’m In</strong>.</p></Panel>
    <ExplorationNotes/>
    <Panel title="Keep playing"><PageLinks entries={[{href:"/cards",name:"Browse all cards"},{href:"/guides/best-cards",name:"Card combinations"},{href:"/endings",name:"Find an ending route"}]}/></Panel>
  </PageFrame>;
}
