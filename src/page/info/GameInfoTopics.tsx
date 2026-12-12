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
  return <PageFrame title="Drunken Goddess Reflux Price, DLC & Special Darling Edition" description={`The Drunken Goddess Reflux price was ${usSteamPrices.base} USD on Steam on ${usSteamPrices.checked}. The base game includes all 11 endings. The Special Darling Edition adds the soundtrack and Digital Artworks.`} trail={[["Game Info","/game-info"],["Price, DLC & Special","/game-info/price"]]}>
    <SectionNav entries={[["Steam prices","#prices"],["Digital extras","#digital-extras"],["Price FAQ","#price-faq"]]}/>
    <Panel title="Drunken Goddess Reflux Price on Steam by edition" id="prices">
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
    <Panel title="Which purchase includes what you want?">
      <h3>Base game for the story, endings and achievements</h3>
      <p>If you are buying to play the story or to reach 99 Showdowns in Hell, start with the base game. The bonus mode opens through Paradise Lost. The Silver Key, Golden Key, Goddess Fragment, Steam achievements, and final glass are part of that same release. Check the Windows requirements and the supported languages on <a href="/game-info">the game information page</a> before comparing extras. The price snapshot above is in US dollars, while Steam displays the offer for your account’s region.</p>
      <h3>Digital Artworks for the PDF and animation files</h3>
      <p>The art DLC requires the game. The listed pack contains a 66-page artbook as well as digital illustrations and GIFs. If you already own the base game and only want those files, select Digital Artworks by name. Check the DLC is marked installed in Steam before going to the local folder. For a look at her standing portraits without opening the DLC, see <a href="/femme-soule#profile">Femme Soule’s character profile</a>.</p>
      <h3>Soundtrack for listening outside the game</h3>
      <p>The soundtrack has its own listing. It includes the soundtrack version of DEMON’S SHOT, which runs 4:15. The official video on <a href="/media/song">the DEMON’S SHOT page</a> is a separate way to hear the theme. The game credits distinguish the vocalist and lyricist, DEMONDICE, from composer and arranger Aiobahn +81.</p>
      <h3>Special Darling Edition for all three items</h3>
      <p>At the listed US snapshot, buying the base game and one $7.99 extra separately comes to $12.98. Buying all three separately comes to $20.97. The bundle was $16.77, a difference of $4.20 against the three separate listings. Compare the actual prices in the cart if a sale or regional price changes those figures, and read the included items if Steam lists a storefront label different from the one you expected.</p>
    </Panel>
    <Panel title="Compare the items in your Steam cart">
      <div className={content.feature}><GameplayShot shot="bar-mirror"/><div>
        <h3>A first copy for play</h3>
        <p>Look for app 4150720 when you are buying the game. The English store shows Drunken Goddess Reflux and the Japanese store shows PUKEY GODDESS SHOT TRICK for that same app. Its Windows installation runs the drinking duels, exploration, and branching story. The artwork and soundtrack names both contain the game title, but those pages list different products and have different app IDs.</p>
        <p>For an account that only wants the story, choose the $4.99 base game at the recorded US price. The steps for the story keys depend on finishing the appropriate matches and collecting the items during exploration. The artwork pack has no role in those triggers. If you want to know what opens the last mode before you decide, visit <a href="/wiki/progression#showdowns">the 99 Showdowns unlock and round planning section</a>.</p>
      </div></div>
      <h3>One add-on after buying the game</h3>
      <p>If you already own the game and only want one extra, the standalone listing makes the choice explicit. Digital Artworks is app 5614680 and includes the PDF, illustration files and GIFs. The soundtrack is app 5614660 and its separate track listing starts with the theme. In the US snapshot the two add-ons are the same price, so decide based on which files you actually want. The two together list at $15.98 separately before any store discount.</p>
      <p>For the artwork pack, look in Properties and open the DLC tab first. If the pack is listed there but is not installed, let Steam install it before opening Manage and Browse Local Files to locate the Digital Artworks folder. If you open the base application and see the title screen, you are looking in the game rather than at the PDF. The folder is where you find the viewer files.</p>
      <h3>All items and the meaning of the bundle discount</h3>
      <p>The Special Darling Edition contains the game and both extras. At the recorded prices, the $16.77 bundle is $4.20 lower than the $20.97 separate total. Compared with buying the base game and just one of the extras, the bundle is $3.79 more at that same snapshot. That comparison assumes the same US display and that you are pricing the base game from scratch. Use the live cart when comparing offers on an account that already has an item.</p>
      <p>Steam shows the current checkout price for your region, so the date and currency above matter. Use the list of included items to distinguish a real bundle from a standalone soundtrack purchase. If the listing says the base game is required, as Digital Artworks does, that line describes a dependency rather than showing a second playable version of the story.</p>
      <p>Windows 10 or 11 in 64-bit is the listed minimum operating system. For a new PC installation, check the CPU, RAM, graphics memory and storage listed in the <a href="/game-info#requirements">minimum PC requirements</a> too. A price comparison has little value if the buyer is on a platform without a confirmed release. Use the game page instead of guessing from the presence of a soundtrack or GIF download.</p>
    </Panel>
    <Panel title="Price and DLC FAQ" id="price-faq"><Faq questions={[
      ["Is Drunken Goddess Reflux free?","Steam sells the base game as a paid title. The announced public demo was cancelled and replaced with a closed playtest."],
      ["What does the Special Darling Edition include?","The Steam bundle includes the full game, the separate soundtrack and Digital Artworks."],
      ["Do I need the artbook or soundtrack to unlock endings?","The base game includes all 11 endings. The add-ons contain music and art files."],
      ["Which package contains the 66-page PDF?","The PDF is in Digital Artworks. The bundle includes the pack, but the soundtrack listing is for music. Confirm the DLC is installed and look in the Digital Artworks folder under the game’s local files."],
      ["Does the paid Steam game include English voice audio?","The base listing marks Japanese for full audio and English for interface and subtitles. Changing the store page language to English or Japanese does not change the game’s app ID."],
    ]}/></Panel>
  </PageFrame>;
}

export function GameplayPage() {
  return <PageFrame title="How to Play Drunken Goddess Reflux" description="Here’s how to play Drunken Goddess Reflux: check the bottles, Lock In or Change, play your setup cards, then pick your glass. You win if Femme reaches her limit and you stay below yours." trail={[["Game Info","/game-info"],["Gameplay","/game-info/gameplay"]]}>
    <SectionNav entries={[["Turn order","#turn-order"],["Win, draw & Overkill","#beat-femme"],["Cards & Deceptions","#rules"],["Exploration","#exploration"]]}/>
    <Panel title="How to play Drunken Goddess Reflux at the table"><div className={content.feature}><GameplayShot shot="challenge-bonus"/>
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
      <h3>How to choose a glass when the obvious finish can fail</h3>
      <p>At 12/16 with a set of 1, 5 and 9, taking the 1 puts you at 13/16 and leaves Femme the 5 and 9. At 29/36, only the 9 finishes her. If the goal is survival, that is a fine outcome even if she takes the 5. If you need to end the duel now, consider a card that changes the allocation. Double-Fist can leave the 9, but you cannot safely take the 1 and 5 at a four-point gap. A successful Bell can leave both, but the base card can fail. Compare its weaker outcome before you play it.</p>
      <p>When your gap is at least seven and all three glasses are known, Double-Fist can direct the 9 by taking the other two. Use Check to find the glass you want to leave and Demon’s Blessing if you need extra strength. Raise the 9 to 18 with a base Blessing and Femme’s meter would reach 47/36, one above the Overkill target. Finish setting up before playing Double-Fist, then pick the 1 and 5 under the new plan.</p>
      <p>Keep the active rule in the calculation. For example, a remembered 5 from the bottle list may display 10 under Double. If your limit is 16 and your current intoxication is 10, the displayed 10 is lethal. The game can offer Water, which normally lowers the current total, but leaving a −3 for Femme can let her fall away from her limit. Read how the current rule affects her side before treating the smallest value as a harmless fallback.</p>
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
    <Panel title="When to return to the stool and when to explore">
      <p>Check the mirror after your third win in the first two story levels. The Silver and Golden Souls are key pickups, so a higher Player LEVEL cannot fill a missing item slot. If you are working toward the third key, an Overkill in story Level 3 lets you visit the room behind the bar. If you go straight back to the stool without exploring, check the room access before assuming the next round advances the fragment route.</p>
      <p>Coins saved in earlier rounds can support the next goal. When you want a particular card, budget for the right rank-I Sin Soul and look for the corresponding House Special. A paid Change may find the bottle sooner, but the free bottle Change usually costs less preparation. If the bottle appears at a strength that would put you at your limit, look for a safer turn to take it and draw the card.</p>
    </Panel>
    <ExplorationNotes/>
    <Panel title="Keep playing"><PageLinks entries={[{href:"/cards",name:"Browse all cards"},{href:"/guides/best-cards",name:"Card combinations"},{href:"/endings",name:"Find an ending route"}]}/></Panel>
  </PageFrame>;
}
